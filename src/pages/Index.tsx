import { site,work,papers,projects,skills,workMetricSuffix,paperMetricSuffix,type Row } from '@/data/content';
import CxrPlate from '@/components/lightbox/CxrPlate';
import CtSection from '@/components/lightbox/CtSection';
import WorkshopGallery from '@/components/lightbox/WorkshopGallery';
import { Button } from '@/components/ui/button';
function Links({footer=false}:{footer?:boolean}){
 const links=footer?[site.links[3],site.links[1],site.links[2],site.links[0]]:site.links;
 return <div className="links">{!footer&&<Button asChild className="primary"><a href={site.resume} target="_blank" rel="noopener noreferrer">{site.resumeButton}</a></Button>}{links.map(l=><a key={l.href} href={l.href} {...(!l.href.startsWith('mailto:')?{target:'_blank',rel:'noopener noreferrer'}:{})}>{l.label}</a>)}</div>;
}
function Rows({id,label,title,rows,suffix}:{id:string;label:string;title:string;rows:Row[];suffix?:string[]}){
 return <section id={id}><div className="wrap"><div className="sec-head"><div className="label">{label}{id==='papers'&&<> · <a href={site.links[0].href} target="_blank" rel="noopener noreferrer">{site.links[0].label}</a></>}</div><h2>{title}</h2></div><ul className="rows">{rows.map((row,i)=><li key={row.title}><div className="when">{row.when}</div><div className="what"><div className="t">{row.href?<a href={row.href} target="_blank" rel="noopener noreferrer">{row.title}</a>:row.title}</div><div className="d">{row.description}{row.metric&&<><span className="n">{row.metric}</span>{suffix?.[i]}</>}</div></div></li>)}</ul></div></section>;
}
export default function Index(){return <>
 <div className="wrap"><header className="site-header"><span className="name-sm">{site.name}</span><nav aria-label="Primary">{site.nav.map(n=><a className={n.id==='projects'?'hide-sm':''} key={n.id} href={`#${n.id}`}>{n.label}</a>)}<a href={site.resume} target="_blank" rel="noopener noreferrer">{site.resumeLabel}</a></nav></header>
  <main className="hero"><div><h1>{site.name}</h1><p className="lede">{site.lede}</p><p className="meta">{site.meta}</p><Links/></div><CxrPlate/></main>
 </div>
 <section><div className="wrap story"><div className="label">{site.story.label}</div><div className="prose"><h2>{site.story.title}</h2><p className="story-opening">{site.story.first}</p><p>{site.story.before}<a href={site.story.href} target="_blank" rel="noopener noreferrer">{site.story.link}</a>{site.story.after}</p><p className="pull">{site.story.pull}</p><div className="facts">{site.story.facts.map(f=><span key={f.label}><b>{f.value}</b>{f.label}</span>)}</div></div><figure><img className="photo" src={site.story.image} alt={site.story.caption} loading="lazy"/><figcaption>{site.story.caption}</figcaption></figure></div></section>
 <CtSection/>
 <Rows id="work" label={site.labels.work} title={site.headings.work} rows={work} suffix={['',workMetricSuffix]}/>
 <Rows id="papers" label={site.labels.papers} title={site.headings.papers} rows={papers} suffix={paperMetricSuffix}/>
 <Rows id="projects" label={site.labels.projects} title={site.headings.projects} rows={projects}/>
 <section><div className="wrap"><div className="sec-head"><div className="label">{site.headings.skills}</div><div className="skills-lines">{skills.map(s=><p key={s}>{s}</p>)}</div></div></div></section>
 <WorkshopGallery/>
 <footer><div className="wrap"><p className="big">{site.footer}</p><Links footer/><p className="credits">{site.credits}</p></div></footer>
 </>;}
