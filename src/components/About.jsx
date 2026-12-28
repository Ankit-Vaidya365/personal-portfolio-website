import Terminal from "./Terminal.jsx";

export default function About() {
  return (
    <section className="band" id="about">
      <div className="wrap about">
        <div className="prose" data-reveal>
          <h2>About</h2>
          <p className="lead">I am a creative problem-solver who enjoys taking systems apart to understand how they work, then building them back better.</p>
          <p>My base is ethical hacking and network security, and I build full websites from the front end to the back end. I learn quickly, bring fresh perspectives and work well in a team.</p>
          <div className="objective glass">
          <h3>Objective</h3>
          <p>Seeking a cybersecurity or IT position where I can apply my ethical hacking and full-stack development skills in a real-world environment, committed to continuous learning and contributing meaningfully to the team from day one.</p>
          </div>
        </div>
        <div className="term-slot" data-reveal style={{ "--i": 1.5 }}><Terminal /></div>
      </div>
    </section>
  );
}
