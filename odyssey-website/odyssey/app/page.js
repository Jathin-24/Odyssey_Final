import Background from '../components/Background'
import Motion from '../components/Motion'
import Register from '../components/Register'
import { DAYS, FAQ } from '../lib/data'
const Logos=()=>(<div className="logos"><span className="badge"><img src="/logos/kits.png" alt="KKR & KSR Institute of Technology & Sciences"/></span><span className="badge"><img src="/logos/ecell.png" alt="Entrepreneurship Cell"/></span></div>)
export default function Home(){return(<>
<Background/><Motion/>
<header className="nav"><Logos/><nav><a href="#voyage">The voyage</a><a href="#evaluation">Evaluation</a><a href="#faq">FAQ</a><a className="btn small" href="#register">Register</a></nav></header>
<main>
<section className="hero">
 <img className="hero-in hero-logo" src="/logos/odyssey.jpg" alt="Odyssey: Beyond the Horizon"/>
 <p className="hero-in lead">A two-day entrepreneurship voyage for KITS Guntur students</p>
 <p className="hero-in meta">Dates and venue to be announced</p>
 <a className="hero-in btn" href="#register">Register now</a>
 <span className="hero-in scroll-hint">Scroll to set sail</span>
</section>
<section className="s" id="about"><h2 className="reveal">Build a startup. Survive the storm.</h2>
 <p className="intro reveal">Odyssey is a startup simulation. Your team turns customer evidence into a venture, adapts when conditions change, and pitches to real investors.</p>
 <div className="grid"><div className="card reveal"><h3>Listen to customers</h3><p>Find the real needs in customer feedback before you build.</p></div>
 <div className="card reveal"><h3>Adapt under pressure</h3><p>A business challenge and a market shock test how you decide.</p></div>
 <div className="card reveal"><h3>Pitch to investors</h3><p>Defend your idea, your numbers and your choices to a panel.</p></div></div></section>
<section className="s voyage" id="voyage"><div className="route"/><h2 className="reveal">The voyage</h2><p className="intro reveal">Nine rounds over two days, from setting sail to landfall.</p>
 {DAYS.map(d=><div className="day" key={d.title}><h3 className="reveal">{d.title}</h3><p className="sub reveal">{d.sub}</p><ol>
  {d.items.map((r,i)=><li key={i} className={'card reveal'+(r.n?'':' break')}><span className="time">{r.time}</span><h4>{r.n&&<b>Round {r.n}</b>}{r.t}</h4><p>{r.d}</p></li>)}</ol></div>)}
</section>
<section className="s" id="evaluation"><h2 className="reveal">How you are evaluated</h2><p className="intro reveal">Two panels, two views of your team. The final weighting is confirmed before the event.</p>
 <div className="grid"><div className="card reveal"><h3>Organizers</h3><p>How clearly you understood the Round 5 challenge and the Round 7 crisis, used your evidence, weighed risks and proposed next steps.</p></div>
 <div className="card reveal"><h3>Investors</h3><p>Your pitch: problem and customer understanding, solution, MVP, business model, feasibility and answers to questions.</p></div></div></section>
<section className="s" id="investors"><h2 className="reveal">The investor panel</h2>
 <div className="card reveal"><p>Resource persons act as investors. They sit in on presentations and the pitch, score the teams, announce results and close the event. The panel will be announced soon.</p></div></section>
<section className="s" id="register"><h2 className="reveal">Register</h2><p className="intro reveal">Open to KITS Guntur students of the 24JR and 25JR batches.</p><div className="reveal"><Register/></div></section>
<section className="s" id="faq"><h2 className="reveal">Questions</h2><div className="reveal">{FAQ.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
</main>
<footer><Logos/><p>Odyssey: Beyond the Horizon · E-Cell, KITS Guntur</p></footer></>)}
