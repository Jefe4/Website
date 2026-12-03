// The 79 questions from the design handoff v3 (v2/chat-test.js): question, expected answer kind, expected fact id.
// DEFERRED: cases that depend on a later Addendum 9 item. They are skipped until that item ships, then removed from this list.
export const DEFERRED: Record<string, string> = { ruta: 'item 5 (Ruta removed)', Go: 'item 5 (Ruta removed)' };
export const CASES: [string, string, string?][] = [
["What is he looking for?","fact","roles"],["Where is Jeffrey based?","fact","location"],["When can he start?","fact","start"],
["How do I contact him?","fact","contact"],["Can I see his resume?","fact","resume"],["What is his embedded background?","fact","embedded"],
["Does he have robotics experience?","fact","embedded"],["Did AI write the code?","fact","ai-use"],["What are his weaknesses?","fact","gaps"],
["What salary does he expect?","fact","salary"],["Does he need visa sponsorship?","fact","auth"],["How old is he?","fact","personal"],
["Are you an AI?","fact","bot"],["Has he had a software engineering job?","fact","swe-job"],["Where does he work now?","fact","job-now"],
["What degree does he have?","fact","education"],["Does he speak Spanish?","fact","spoken"],["Can I see the code?","fact","code"],
["Why should we hire him?","fact","strengths"],["What programming languages does he know?","fact","languages"],
["Tell me about Watchtower","project"],["What is the status of Dog Watchdog?","project"],["How is Mission Control built?","project"],
["What is Novum?","project"],["tell me about the drone","project"],["Which projects are live?","list"],["How many projects are there?","list"],
["Where has he used Python?","skill"],["Where has he used C++?","skill"],["Does he know Rust?","skill"],
["Show me the embedded projects","list"],["security projects","list"],["Compare Watchtower and Swarm","compare"],
["What is his favorite pizza?","none"],["asdf qwer","none"],["Does he do trading?","none"],["cloud experience?","fact","cloud"],
["Does he have machine learning experience?","fact","ml"],["How does he test his work?","fact","testing"],["hi","fact","hello"],
["What is the hardest problem he solved?","fact","hardest"],["Tell me about PenTesting","project"],["is quantum lab finished?","project"],
// short and casual phrasing that failed on the live site
["what does he do","fact","who"],["experience with AI","fact","ai"],["projects","fact","projects"],["skills","fact","languages"],
["can he work remote","fact","location"],["why should I hire him","fact","strengths"],["gamecast","project"],["help","help","help"],
["what can I ask","help","help"],["?","help","help"],["ai","fact","ai"],["embedded","fact","embedded"],["contact","fact","contact"],
["python","skill"],["resume","fact","resume"],["what has he built","fact","projects"],["who is this guy","fact","who"],
["education","fact","education"],["experience","fact","job-now"],["work experience","fact","job-now"],["location","fact","location"],
["is he available","fact","start"],["can I try something","fact","live"],["demo","fact","live"],["slate","project"],
["does he want to work on autonomous drones","fact","drone-goal"],["autonomous flight","fact","drone-goal"],["wachtower","project"],["pentesting status","project"],
["what is his AI experience?","fact","ai"],["radar","project"],["security","fact","security-approach"],["weaknesses","fact","gaps"],["strengths","fact","strengths"],
["Go","none"],["ruta","none"],
];
