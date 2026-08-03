import type { CareerId, CareerProfile } from '../types'

export const careers: Record<CareerId, CareerProfile> = {
  'ai-product-manager': {
    id: 'ai-product-manager', title: 'AI Product Manager',
    description: 'İnsan ihtiyaçlarını, iş hedeflerini ve yapay zekâ olanaklarını net bir ürün vizyonunda buluşturma potansiyelin yüksek.',
    strongestSkill: 'Stratejik düşünme', firstSkill: 'AI ürün keşfi ve prompt prototipleme', transitionTime: '3–6 ay', accent: 'from-violet-400 to-indigo-400',
  },
  'ai-engineer': {
    id: 'ai-engineer', title: 'AI Engineer',
    description: 'Merakın ve sistem kurma yaklaşımın, yapay zekâ modellerini gerçek problemlere uygulayan güçlü bir üretici profiline işaret ediyor.',
    strongestSkill: 'Teknik problem çözme', firstSkill: 'Python ve LLM API temelleri', transitionTime: '6–12 ay', accent: 'from-blue-400 to-cyan-300',
  },
  'data-analyst': {
    id: 'data-analyst', title: 'Data Analyst',
    description: 'Gürültünün içinden anlamlı sinyali bulma ve kararları kanıtla güçlendirme biçimin, veri odaklı rollerde seni öne çıkarabilir.',
    strongestSkill: 'Analitik düşünme', firstSkill: 'SQL ve veri görselleştirme', transitionTime: '3–6 ay', accent: 'from-cyan-300 to-emerald-300',
  },
  'ux-ui-designer': {
    id: 'ux-ui-designer', title: 'UX/UI Designer',
    description: 'Empatin ve görsel düşünme gücün, karmaşık yapay zekâ ürünlerini insanların güvenle kullanacağı sade deneyimlere dönüştürebilir.',
    strongestSkill: 'Kullanıcı empatisi', firstSkill: 'Figma ve AI etkileşim tasarımı', transitionTime: '4–8 ay', accent: 'from-fuchsia-400 to-pink-300',
  },
  'ai-content-strategist': {
    id: 'ai-content-strategist', title: 'AI Content Strategist',
    description: 'Hikâye kurma ve fikirleri sadeleştirme yeteneğin, yapay zekâ ile tutarlı ve etkili içerik sistemleri geliştirmen için güçlü bir temel.',
    strongestSkill: 'Yaratıcı iletişim', firstSkill: 'AI içerik sistemleri ve editoryal strateji', transitionTime: '2–4 ay', accent: 'from-purple-400 to-orange-300',
  },
  'digital-entrepreneur': {
    id: 'digital-entrepreneur', title: 'Digital Entrepreneur',
    description: 'Fırsatları hızla görüp harekete geçme eğilimin, yapay zekâ destekli ürünleri bağımsız bir işe dönüştürmeye uygun olduğunu gösteriyor.',
    strongestSkill: 'Fırsat yaratma', firstSkill: 'No-code AI otomasyonları ve teklif tasarımı', transitionTime: '2–6 ay', accent: 'from-indigo-400 to-violet-300',
  },
}
