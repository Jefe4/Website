import ViewSwitcher from '@/components/ViewSwitcher';
import ZoomPageInteractive from './ZoomPageInteractive';

// Generated from design/Zoom.dc.html by the box-side converter. Copy is verbatim from the design.
export default function ZoomPage() {
  return (
    <div className="da4e2742 theme-root">
      <a className="skip-link" href="#main-content">
        {'Skip to content'}
      </a>{' '}
      <header className="d02cdccc">
        {' '}
        <a className="d753be35" href="/">
          {'Jeffrey Gomez'}
        </a>{' '}
        <span className="sb-slot sb-push" />
        <a className="dabc4c9b" href="/#contact">
          {'Get in touch'}
        </a>{' '}
      </header>{' '}
      <ViewSwitcher current="zoom" /> <ZoomPageInteractive />{' '}
    </div>
  );
}
