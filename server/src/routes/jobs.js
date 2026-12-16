const router=require('express').Router();const db=require('../config/db');const {authenticate,authorize}=require('../middleware/auth');
router.get('/',async(req,res,next)=>{try{const where=["j.status='published'","(j.expires_at IS NULL OR j.expires_at>=CURRENT_DATE)"];const values=[];if(req.query.q){where.push('(j.title LIKE ? OR j.description LIKE ? OR c.name LIKE ?)');const q=`%${String(req.query.q).slice(0,100)}%`;values.push(q,q,q);}if(req.query.type){where.push('j.job_type=?');values.push(String(req.query.type).slice(0,40));}if(req.query.location){where.push('j.location LIKE ?');values.push(`%${String(req.query.location).slice(0,100)}%`);}if(req.query.category){where.push('j.category=?');values.push(String(req.query.category).slice(0,80));}const limit=Math.min(Math.max(Number(req.query.limit)||30,1),100);const [jobs]=await db.execute(`SELECT j.id,j.title,j.location,j.job_type,j.category,j.salary_range,j.created_at,c.name AS company_name FROM jobs j JOIN companies c ON c.id=j.company_id WHERE ${where.join(' AND ')} ORDER BY j.created_at DESC LIMIT ${limit}`,values);res.json({jobs});}catch(e){next(e);}});
router.get('/recommended', authenticate, authorize('seeker'), async (req, res, next) => {
  try {
    const [[skillCount]] = await db.execute(
      'SELECT COUNT(*) AS total FROM seeker_skills ss JOIN seeker_profiles sp ON sp.id=ss.seeker_profile_id WHERE sp.user_id=?',
      [req.user.id]
    );
    if (!Number(skillCount.total)) return res.json({ hasSkills: false, jobs: [] });
    const [jobs] = await db.execute(
      "SELECT j.id,j.title,j.location,j.job_type,j.category,j.salary_range,j.created_at,c.name AS company_name,COUNT(DISTINCT s.id) AS matched_skill_count,GROUP_CONCAT(DISTINCT s.name ORDER BY s.name SEPARATOR ', ') AS matched_skills FROM seeker_profiles sp JOIN seeker_skills ss ON ss.seeker_profile_id=sp.id JOIN skills s JOIN jobs j ON LOCATE(LOWER(s.name),LOWER(CONCAT_WS(' ',j.title,j.category,j.description,j.requirements)))>0 JOIN companies c ON c.id=j.company_id WHERE sp.user_id=? AND j.status='published' AND (j.expires_at IS NULL OR j.expires_at>=CURRENT_DATE) AND NOT EXISTS (SELECT 1 FROM applications a WHERE a.job_id=j.id AND a.seeker_profile_id=sp.id) GROUP BY j.id ORDER BY matched_skill_count DESC,j.created_at DESC LIMIT 6",
      [req.user.id]
    );
    res.json({ hasSkills: true, jobs });
  } catch (error) {
    next(error);
  }
});router.get('/mine',authenticate,authorize('employer'),async(req,res,next)=>{try{const [jobs]=await db.execute('SELECT j.id,j.title,j.location,j.job_type,j.category,j.status,j.created_at,COUNT(a.id) AS applicant_count FROM jobs j LEFT JOIN applications a ON a.job_id=j.id WHERE j.posted_by=? GROUP BY j.id ORDER BY j.created_at DESC',[req.user.id]);res.json({jobs});}catch(e){next(e);}});
router.get('/filters', async (req, res, next) => {
  try {
    const [rows] = await db.execute(
      "SELECT DISTINCT j.title,j.category,j.location,j.job_type FROM jobs j WHERE j.status='published' AND (j.expires_at IS NULL OR j.expires_at>=CURRENT_DATE) ORDER BY j.title"
    );
    const values = { titles: new Set(), categories: new Set(), locations: new Set(), types: new Set() };
    for (const row of rows) {
      if (row.title) values.titles.add(row.title);
      if (row.category) values.categories.add(row.category);
      if (row.location) values.locations.add(row.location);
      if (row.job_type) values.types.add(row.job_type);
    }
    res.json(Object.fromEntries(Object.entries(values).map(([key, set]) => [key, Array.from(set)])));
  } catch (error) {
    next(error);
  }
});
router.get('/:id',async(req,res,next)=>{try{const [rows]=await db.execute("SELECT j.id,j.title,j.description,j.requirements,j.location,j.job_type,j.category,j.salary_range,j.created_at,c.name AS company_name,c.description AS company_description FROM jobs j JOIN companies c ON c.id=j.company_id WHERE j.id=? AND j.status='published' AND (j.expires_at IS NULL OR j.expires_at>=CURRENT_DATE)",[req.params.id]);if(!rows[0])return res.status(404).json({message:'This opportunity is no longer available.'});res.json({job:rows[0]});}catch(e){next(e);}});
router.post('/',authenticate,authorize('employer'),async(req,res,next)=>{try{const {title,description,requirements='',location,jobType,category='',salaryRange='',expiresAt=null}=req.body||{};if(!title||String(title).trim().length<3||!description||String(description).trim().length<20||!location||!jobType)return res.status(400).json({message:'Add a title, location, job type, and a description of at least 20 characters.'});const [companies]=await db.execute('SELECT id FROM employer_profiles WHERE user_id=?',[req.user.id]);if(!companies[0])return res.status(400).json({message:'Complete your employer profile before posting a vacancy.'});const [r]=await db.execute('INSERT INTO jobs (company_id,posted_by,title,description,requirements,location,job_type,category,salary_range,expires_at,status) VALUES (?,?,?,?,?,?,?,?,?,?,?)',[companies[0].id,req.user.id,String(title).trim(),String(description).trim(),String(requirements).trim(),String(location).trim(),String(jobType),String(category).trim(),String(salaryRange).trim()||null,expiresAt||null,'pending']);res.status(201).json({id:r.insertId,message:'Your vacancy was submitted for review.'});}catch(e){next(e);}});
router.patch('/:id',authenticate,authorize('employer'),async(req,res,next)=>{try{const allowed=['title','description','requirements','location','job_type','category','salary_range','expires_at'];const updates=Object.entries(req.body||{}).filter(([k,v])=>allowed.includes(k)&&v!==undefined);if(!updates.length)return res.status(400).json({message:'Provide at least one valid vacancy field. Moderation status is managed by administrators.'});const [r]=await db.execute(`UPDATE jobs SET ${updates.map(([k])=>`${k}=?`).join(', ')},updated_at=CURRENT_TIMESTAMP WHERE id=? AND posted_by=?`,[...updates.map(([,v])=>v),req.params.id,req.user.id]);if(!r.affectedRows)return res.status(404).json({message:'Vacancy not found.'});res.json({message:'Vacancy updated.'});}catch(e){next(e);}});
router.delete('/:id',authenticate,authorize('employer'),async(req,res,next)=>{try{const [r]=await db.execute("UPDATE jobs SET status='closed',updated_at=CURRENT_TIMESTAMP WHERE id=? AND posted_by=?",[req.params.id,req.user.id]);if(!r.affectedRows)return res.status(404).json({message:'Vacancy not found.'});res.status(204).end();}catch(e){next(e);}});
module.exports=router;



