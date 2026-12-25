import FeatureCard from './FeatureCard.jsx'
import SectionTitle from './SectionTitle.jsx'
import { program } from '../data/program.js'

function Program() {
  return (
    <section className="program-section" id="programme">
      <SectionTitle
        kicker="Le programme"
        title="Apprendre, pratiquer, livrer."
        text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
      />
      <div className="feature-grid">
        {program.map((item) => (
          <FeatureCard
            key={item.id}
            number={item.number}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  )
}

export default Program
