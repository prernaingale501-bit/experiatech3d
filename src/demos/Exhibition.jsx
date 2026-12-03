import { useLayoutEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { m } from 'framer-motion';
import gsap from 'gsap';
import { SceneView, serviceKinds } from '../world/World';
import { useExhibition } from './store';
import Commerce from './Commerce';
import Enterprise from './Enterprise';
import { CloudLab, NeuralLab, SecurityRoom } from './Systems';
import { DesignStudio, SpatialStudio, TransformationPlanner, spatialStart } from './Studios';
import './exhibition.css';

const exhibits = {
  'software-development': { title: 'Meridian Operations', detail: 'Manage an enterprise workspace across projects, CRM, records, and reports.', View: Enterprise },
  'web-development': { title: 'Orbit Supply Storefront', detail: 'Browse a working storefront, filter products, and place a sample order.', View: Commerce },
  'mobile-app-development': { title: 'Orbit Supply Mobile', detail: 'Use the live phone screen to sign in, browse, and check out.', View: Commerce },
  'ai-machine-learning': { title: 'Neural Network Lab', detail: 'Choose a synthetic dataset, tune training parameters, and test a simulated prediction.', View: NeuralLab },
  'ui-ux-design': { title: 'Product Design Studio', detail: 'Compose a landing page and preview the layout on three screen sizes.', View: DesignStudio },
  'cloud-devops': { title: 'Cloud Infrastructure Lab', detail: 'Provision private resources, deploy a sample application, and inspect CPU metrics.', View: CloudLab },
  cybersecurity: { title: 'Security Control Room', detail: 'Review sample incident telemetry, compare defensive policies, and triage alerts.', View: SecurityRoom },
  'digital-transformation': { title: 'Transformation Planner', detail: 'Explore a sample modernization roadmap and estimate its operational impact.', View: TransformationPlanner },
  'emerging-technologies': { title: 'Spatial Object Studio', detail: 'Edit a live 3D object and inspect it from different angles.', View: SpatialStudio },
};

export default function Exhibition({ service, reduced }) {
  const { state } = useLocation();
  const stage = useRef(null);
  const city = state?.from === 'city';
  const { title, detail, View } = exhibits[service.slug];
  const kind = serviceKinds[service.slug];
  const spatial = useExhibition((store) => store.sessions.spatial);
  const neural = useExhibition((store) => store.sessions.neural);
  const security = useExhibition((store) => store.sessions.security);
  const cloud = useExhibition((store) => store.sessions.cloud);
  const studio = useExhibition((store) => store.sessions.studio);
  const device = useExhibition((store) => store.sessions[kind === 'mobile' ? 'mobile' : 'web']);
  const workspace = useExhibition((store) => store.sessions.enterprise);
  const visualKind = kind === 'processor' ? 'workstation' : kind;
  const variant = kind === 'processor' ? Math.max(0, ['Projects','CRM','Records','Reports'].indexOf(workspace?.view)) :
    Math.max(0, ['Home','Browse','Cart','Profile'].indexOf(device?.page));

  const tint = kind === 'spatial' ? (spatial ?? spatialStart).color : kind === 'design' ? studio?.color :
    kind === 'shield' && security?.protected === false ? '#e6a875' : undefined;
  const visualState = kind === 'spatial' ? spatial ?? spatialStart :
    kind === 'neural' ? { activity: neural?.series.length ?? 0 } :
      kind === 'cloud' ? { capacity: cloud?.servers.length ?? 1, linked: cloud?.servers.some((server) => server.linked) ?? false } : undefined;

  useLayoutEffect(() => {
    if (reduced) return;
    const context = gsap.context(() => gsap.from('.exhibit-visual', { opacity: 0, scale: .94, duration: .57, ease: 'power2.out' }), stage);
    return () => context.revert();
  }, [reduced]);

  return <section className="exhibition" ref={stage}>
    <header className="exhibit-header">
      <div><p className="world-kicker">{service.title} · Interactive demo</p><h1>{title}</h1><p>{detail}</p></div>
      <Link className="world-button world-button-secondary" to={city ? '/#digital-city' : `/services/${service.slug}`}>{city ? 'Return to 3D World' : 'Exit Demo'}</Link>
    </header>
    <div className="exhibit-layout">
      <aside className="exhibit-visual">
        <SceneView kind={visualKind} color={tint ?? service.accent} reduced={reduced} visualState={visualState} variant={variant} />
        <span className="demo-caption">Exhibit viewport</span>
      </aside>
      <m.div className="exhibit-interaction" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : .35 }}>
        <View mobile={kind === 'mobile'} />
      </m.div>
    </div>
  </section>;
}
