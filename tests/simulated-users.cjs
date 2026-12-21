// Synthetic functional tests. No actual students or user-submitted feedback.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict'), path=require('node:path');
const fixtures=[
{id:'A',role:'AI算法实习生',jd:'熟悉 Python、机器学习、深度学习，参与模型训练、实验与性能评估。',resume:'大三计算机相关专业；课程项目为图片分类，使用 Python 训练模型，比较不同参数并记录准确率。',type:'综合面试',level:'标准',priority:'成长空间',answers:['我是计算机相关专业大三学生，负责一个图像分类项目。我用 Python 训练深度学习模型，先清理数据，再划分验证集，最终通过3次实验对比准确率。希望在实习中学习模型优化。','首先使用 Python 构建训练流程，然后控制实验变量，比较验证集准确率并记录模型性能。困难在于数据类别不均衡，我采用数据增强和分层采样，最后以独立验证集检验效果。','我会先与团队确认交付目标和指标，再复用已有训练代码，第一天建立模型基线，后续安排实验与误差分析，最后提交实验报告和可复现代码。'],hypotheticalFeedback:'能从个人项目追问技术细节，报告清晰；希望技术问题区分模型原理与工程实践。'},
{id:'B',role:'数据分析实习生',jd:'熟悉 SQL、Python、数据分析、指标体系，能输出业务报告。',resume:'大二信息管理专业；参加校园消费数据分析课程，负责 SQL 汇总、Python 清洗和可视化，完成小组报告。',type:'技术面试',level:'标准',priority:'工作内容',answers:['我负责校园消费数据分析项目，使用 SQL 聚合数据并检查异常值，然后用 Python 生成可视化报告。最终将不同消费类别的月度趋势汇总成4张图表。','我首先通过 SQL 检查重复记录和缺失字段，再用 Python 验证统计口径，和原始日志中的样本交叉核对，最后让组员复核报告中的指标。','我会先确认业务目标，分析数据来源是否完整，建立最简版本的指标报告，然后根据业务反馈修正统计口径。'],hypotheticalFeedback:'岗位相关问题具有针对性；希望支持 SQL 实际作答和代码评测。'},
{id:'C',role:'产品经理实习生',jd:'负责用户需求分析、产品设计、团队沟通、运营指标与报告。',resume:'大二管理类专业；参加校园活动报名小程序设计，负责访谈提纲、功能草图与需求整理。',type:'行为面试',level:'入门',priority:'团队氛围',answers:['我是大二学生，参加过校园报名工具的产品设计。我负责整理10份模拟用户访谈记录，形成需求清单并与开发同学沟通，最终完成原型。','我先整理用户的需求，和团队讨论功能优先级。当同学意见不一致时，我提出用流程原型验证不同方案，最后统一了最紧急的功能。','我暂时没有相关案例。'],hypotheticalFeedback:'行为题容易理解，STAR 提示有帮助；希望给出回答改写示范。'},
{id:'D',role:'软件开发实习生',jd:'熟悉 Java、数据库、Git、后端测试及部署。',resume:'大一软件工程专业；完成 Java 课程作业，了解 Git，未参加过企业实习。',type:'综合面试',level:'入门',priority:'岗位稳定性',answers:['我学过 Java。','我不太清楚。',''],hypotheticalFeedback:'系统可以识别短回答和跳过问题；建议增加初学者学习路径及参考答案。'}
];
const source=fs.readFileSync(path.join(__dirname,'../dist/app.js'),'utf8');
const boundary=source.lastIndexOf("\n$('#statusBtn').onclick");
assert(boundary>0,'browser bootstrap boundary missing');
const sandbox={console,document:{querySelector:()=>({})},localStorage:{getItem:()=>null,setItem:()=>{}}};
vm.createContext(sandbox);
vm.runInContext(source.slice(0,boundary)+'\nthis.testRun = (f)=>{session={...f,rounds:3,entries:[]}; for(let i=0;i<3;i++){const q=localQuestion(session,i);session.entries.push({role:roleAt(i),question:q,answer:f.answers[i]});}return {report:localReport(session),reverse:reverseLocal({role:f.role,jd:f.jd,priority:f.priority})};};',sandbox);
const results=fixtures.map(f=>{
 const result=sandbox.testRun(f);
 assert.equal(result.report.entries.length,3);
 assert.equal(result.report.dims.length,4);
 assert(result.report.dims.every(n=>n>=0&&n<=100));
 assert.equal(result.reverse.length,5);
 assert.equal(result.reverse[0].category,f.priority);
 return {...f,...result}
});
assert(results[3].report.entries[2].advice.includes('未作答'));
assert(results[0].report.score>results[3].report.score);
console.log(JSON.stringify({dataType:'synthetic developer functional test; not real participant feedback',tests:results},null,2));
