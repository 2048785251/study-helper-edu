javascript
export default async function
 handler(req) { 
const API_KEY = process.env.DOUBAO_API_KEY;
 const API_URL = "https://ark.cn-beijing.volces.com/api/v3/chat/completions";
 const {q} = await req.json(); 
const gptRes = await fetch(API_URL, { method: 'POST', 
headers: { 'Content-Type':'application/json',
 'Authorization':`Bearer ${API_KEY}` },
 body: JSON.stringify({ model: "你的豆包模型ID", messages: [ {role:"system", content:"你是专业的数理化答疑老师，给学生解答题目时必须分步写清推导过程，通俗易懂，不要跳步。"}, 
{role:"user", content:q} ] }) }) 
const resData = await gptRes.json(); 
return Response.json({result: resData.choices[0].message.content}) }