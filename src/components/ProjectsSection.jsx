import { useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { github, projects } from '../data/portfolio';

export default function ProjectsSection() {
  const dialog = useRef(null);
  const [project, setProject] = useState(null);
  function show(item) {
    setProject(item);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  }

  return (
    <section className="work wrap" id="projects" aria-labelledby="work-title">
      <div className="work-heading">
        <h2 id="work-title">Selected work<sup>({String(projects.length).padStart(2, '0')})</sup></h2>
        <a className="inline-link" href={github + '?tab=repositories'}>All repositories <ArrowUpRight /></a>
      </div>
      <ol>
        {projects.map((item, index) => (
          <li key={item.id}>
            <button className="project" aria-haspopup="dialog" onClick={() => show(item)}>
              <span className="number">{String(index + 1).padStart(2, '0')}</span>
              <span className="thumb"><img src={'./projects/' + item.id + '.webp'} loading="lazy" alt="" /></span>
              <span className="project-name">{item.title}</span>
              <span className="category">{item.category}</span>
              <span className="round"><ArrowUpRight strokeWidth={1.5} /></span>
            </button>
          </li>
        ))}
      </ol>
      <dialog ref={dialog} className="detail" aria-labelledby="project-title"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="detail-body">
          <button className="round close" aria-label="Close project" onClick={() => dialog.current.close()}><X /></button>
          {project && <>
            <img src={'./projects/' + project.id + '.webp'} alt="" />
            <div className="detail-copy">
              <div className="label">{project.category}</div>
              <h3 id="project-title">{project.title}</h3>
              <p>{project.description}</p>
              <p>{project.detail}</p>
              <p className="tools">{project.tools}</p>
              <div className="actions">
                <a className="inline-link" href={github + '/' + project.repo}>GitHub <ArrowUpRight /></a>
                {project.demo && <a className="inline-link" href={project.demo}>Live site <ArrowUpRight /></a>}
              </div>
            </div>
          </>}
        </div>
      </dialog>
    </section>
  );
}
