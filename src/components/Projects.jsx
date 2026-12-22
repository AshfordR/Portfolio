import { Fragment, useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import styles from './Projects.module.css';

function ProjectLinks({ project }) {
  if (!project.repositoryUrl && !project.demoUrl) {
    return <span className={styles.linkNote}>{project.linkNote}</span>;
  }

  return (
    <div className={styles.projectLinks}>
      {project.repositoryUrl && (
        <a
          className="editorial-link"
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Source code for ${project.title}`}
        >
          Source code <span aria-hidden="true">↗</span>
        </a>
      )}
      {project.demoUrl && (
        <a
          className="editorial-link"
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live demo of ${project.title}`}
        >
          Live demo <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  );
}

function FlowDiagram({ steps, caption }) {
  return (
    <figure className={styles.flowWrapper} aria-label="Conceptual workflow architecture">
      <div className={styles.flowRail}>
        {steps.map((node, index) => (
          <Fragment key={node.step}>
            <div className={styles.flowNode}>
              <span className={styles.flowNum}>{node.step}</span>
              <span className={styles.flowLabel}>{node.label}</span>
              <span className={styles.flowDetail}>{node.detail}</span>
            </div>
            {index < steps.length - 1 && (
              <span className={styles.flowConnector} aria-hidden="true">
                →
              </span>
            )}
          </Fragment>
        ))}
      </div>
      <figcaption className={styles.flowCaption}>{caption}</figcaption>
    </figure>
  );
}

function CaseStudyEnterprise({ project }) {
  return (
    <article className={`${styles.caseStudy} ${styles.featuredCase}`}>
      <div className={styles.caseTopMeta}>
        <span className={styles.caseCode}>{project.code}</span>
        <span className="mono-label">{project.categoryLabel}</span>
        <span className={styles.caseContext}>{project.context}</span>
      </div>

      <h3 className={styles.featuredTitle}>{project.title}</h3>

      <FlowDiagram steps={project.flowSteps} caption={project.flowCaption} />

      <div className={styles.triColumns}>
        <div className={styles.detailBlock}>
          <h4 className={styles.detailLabel}>Problem</h4>
          <p>{project.problem}</p>
        </div>
        <div className={styles.detailBlock}>
          <h4 className={styles.detailLabel}>Technical Approach</h4>
          <p>{project.approach}</p>
        </div>
        <div className={styles.detailBlock}>
          <h4 className={styles.detailLabel}>My Contribution</h4>
          <p>{project.contribution}</p>
        </div>
      </div>

      <div className={styles.caseFooter}>
        <div className={styles.stackRow} aria-label="Technology stack">
          <span className={styles.stackTitle}>Stack</span>
          <span className={styles.stackList}>{project.stack.join(' · ')}</span>
        </div>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function CaseStudySplitLeft({ project }) {
  return (
    <article className={`${styles.caseStudy} ${styles.splitLeftCase}`}>
      <div className={styles.specRail}>
        <div className={styles.railTop}>
          <span className={styles.caseCode}>{project.code}</span>
          <span className="mono-label">{project.categoryLabel}</span>
        </div>

        <dl className={styles.specList}>
          {project.pipeline.map((item) => (
            <div key={item.label} className={styles.specItem}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.narrativeCol}>
        <div className={styles.narrativeHead}>
          <p className={styles.caseContextInline}>{project.context}</p>
          <h3 className={styles.caseTitle}>{project.title}</h3>
        </div>

        <div className={styles.stackedDetails}>
          <div className={styles.detailRow}>
            <h4 className={styles.detailLabel}>Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div className={styles.detailRow}>
            <h4 className={styles.detailLabel}>Technical Approach</h4>
            <p>{project.approach}</p>
          </div>
          <div className={styles.detailRow}>
            <h4 className={styles.detailLabel}>My Contribution</h4>
            <p>{project.contribution}</p>
          </div>
        </div>

        <div className={styles.caseFooter}>
          <div className={styles.stackRow} aria-label="Technology stack">
            <span className={styles.stackTitle}>Stack</span>
            <span className={styles.stackList}>{project.stack.join(' · ')}</span>
          </div>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function CaseStudySplitRight({ project }) {
  return (
    <article className={`${styles.caseStudy} ${styles.splitRightCase}`}>
      <div className={styles.narrativeCol}>
        <div className={styles.caseTopMetaCompact}>
          <span className={styles.caseCode}>{project.code}</span>
          <span className="mono-label">{project.categoryLabel}</span>
        </div>

        <div className={styles.narrativeHead}>
          <p className={styles.caseContextInline}>{project.context}</p>
          <h3 className={styles.caseTitle}>{project.title}</h3>
        </div>

        <div className={styles.stackedDetails}>
          <div className={styles.detailRow}>
            <h4 className={styles.detailLabel}>Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div className={styles.detailRow}>
            <h4 className={styles.detailLabel}>Technical Approach</h4>
            <p>{project.approach}</p>
          </div>
          <div className={styles.detailRow}>
            <h4 className={styles.detailLabel}>My Contribution</h4>
            <p>{project.contribution}</p>
          </div>
        </div>

        <div className={styles.caseFooter}>
          <div className={styles.stackRow} aria-label="Technology stack">
            <span className={styles.stackTitle}>Stack</span>
            <span className={styles.stackList}>{project.stack.join(' · ')}</span>
          </div>
          <ProjectLinks project={project} />
        </div>
      </div>

      <aside className={styles.deployPanel} aria-label="Deployment architecture summary">
        <div className={styles.deployHead}>
          <span className="mono-label">Deployment Profile</span>
          <span className={styles.deployCode}>{project.code}</span>
        </div>
        <dl className={styles.specList}>
          {project.deploymentSpecs.map((item) => (
            <div key={item.label} className={styles.specItem}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { ref, isVisible } = useReveal();

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const filterBar = (
    <div className={styles.filterBar} role="tablist" aria-label="Filter projects by category">
      {PROJECT_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`${styles.filterBtn} ${isActive ? styles.filterActive : ''}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <section id="projects" className="band-paper" aria-labelledby="projects-heading">
      <div className="container" ref={ref} data-reveal data-visible={isVisible}>
        <SectionHeader
          index="03"
          label="Selected Projects"
          heading={<span id="projects-heading">Engineering case studies.</span>}
          aside={filterBar}
        />

        <div className={styles.list}>
          {visibleProjects.map((project) => {
            if (project.layout === 'featured-flow') {
              return <CaseStudyEnterprise key={project.id} project={project} />;
            }
            if (project.layout === 'split-left-spec') {
              return <CaseStudySplitLeft key={project.id} project={project} />;
            }
            return <CaseStudySplitRight key={project.id} project={project} />;
          })}
        </div>
      </div>
    </section>
  );
}
