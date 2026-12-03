import ProjectsPageInteractive from './ProjectsPageInteractive';
import ViewSwitcher from '@/components/ViewSwitcher';

// Generated from design/Projects.dc.html by the box-side converter. Copy is verbatim from the design.
export default function ProjectsPage() {
  return (
    <div className="da4e2742 theme-root">
      <a className="skip-link" href="#main-content">
        {'Skip to content'}
      </a>{' '}
      <header className="d02cdccc">
        {' '}
        <a className="db676de7" href="/">
          {'Jeffrey Gomez'}
        </a>{' '}
        <span className="sb-slot sb-push" />
        <a className="dabc4c9b" href="/#contact">
          {'Get in touch'}
        </a>{' '}
      </header>{' '}
      <ViewSwitcher current="projects" /> <ProjectsPageInteractive />{' '}
    </div>
  );
}
