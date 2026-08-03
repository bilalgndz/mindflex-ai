import type { QuizQuestion } from '../types'

export const questions: QuizQuestion[] = [
  {
    id: 'problem-style', eyebrow: 'Problem çözme stilin',
    question: 'Karmaşık bir problemle karşılaştığında ilk refleksin ne olur?',
    options: [
      { id: 'roadmap', label: 'Büyük resmi görür, öncelikleri ve yol haritasını çıkarırım.', weights: { 'ai-product-manager': 4, 'digital-entrepreneur': 2 } },
      { id: 'prototype', label: 'Hemen çalışan bir prototip kurup test ederim.', weights: { 'ai-engineer': 4, 'digital-entrepreneur': 2 } },
      { id: 'evidence', label: 'Veriyi inceler, örüntüleri ve kanıtları ararım.', weights: { 'data-analyst': 4, 'ai-engineer': 1 } },
      { id: 'people', label: 'İnsanların asıl ihtiyacını anlamak için gözlem yaparım.', weights: { 'ux-ui-designer': 4, 'ai-content-strategist': 2 } },
    ],
  },
  {
    id: 'flow-state', eyebrow: 'Akışa girdiğin an',
    question: 'Hangi iş seni zamanın nasıl geçtiğini unutturacak kadar içine çeker?',
    options: [
      { id: 'systems', label: 'Sistemler kurmak, kodlamak ve teknik şeyleri çözmek.', weights: { 'ai-engineer': 4, 'data-analyst': 1 } },
      { id: 'visuals', label: 'Akıcı, estetik ve sezgisel deneyimler tasarlamak.', weights: { 'ux-ui-designer': 4, 'ai-product-manager': 1 } },
      { id: 'stories', label: 'Fikirleri güçlü hikâyelere ve içeriklere dönüştürmek.', weights: { 'ai-content-strategist': 4, 'ux-ui-designer': 1 } },
      { id: 'opportunity', label: 'Yeni bir fırsatı işe, ürüne veya gelire çevirmek.', weights: { 'digital-entrepreneur': 4, 'ai-product-manager': 2 } },
    ],
  },
  {
    id: 'team-role', eyebrow: 'Takımdaki süper gücün',
    question: 'Bir ekip projesinde insanlar en çok hangi konuda sana gelir?',
    options: [
      { id: 'alignment', label: 'Herkesi ortak hedefte buluşturmak ve karar vermek.', weights: { 'ai-product-manager': 4, 'digital-entrepreneur': 1 } },
      { id: 'technical', label: 'Teknik engelleri aşmak ve çözüm üretmek.', weights: { 'ai-engineer': 4, 'data-analyst': 1 } },
      { id: 'insight', label: 'Rakamları anlamlandırmak ve net içgörüler çıkarmak.', weights: { 'data-analyst': 4, 'ai-product-manager': 1 } },
      { id: 'communication', label: 'Karmaşık fikirleri sade ve etkileyici anlatmak.', weights: { 'ai-content-strategist': 4, 'ux-ui-designer': 1 } },
    ],
  },
  {
    id: 'ideal-output', eyebrow: 'Üretmek istediğin etki',
    question: 'Bir ay sonunda elinde hangi somut çıktının olması seni en çok tatmin eder?',
    options: [
      { id: 'launched-product', label: 'Gerçek kullanıcıların sevdiği, yayına alınmış bir ürün.', weights: { 'ai-product-manager': 3, 'digital-entrepreneur': 3 } },
      { id: 'smart-model', label: 'Zor bir işi otomatikleştiren akıllı bir model.', weights: { 'ai-engineer': 4, 'data-analyst': 1 } },
      { id: 'dashboard', label: 'Önemli bir kararı değiştiren veri hikâyesi.', weights: { 'data-analyst': 4, 'ai-product-manager': 1 } },
      { id: 'experience', label: 'İnsanların kolayca kullandığı etkileyici bir deneyim.', weights: { 'ux-ui-designer': 4, 'ai-content-strategist': 1 } },
    ],
  },
  {
    id: 'future', eyebrow: 'Gelecek vizyonun',
    question: 'Yapay zekâ çağındaki kariyerin sana en çok ne sağlamalı?',
    options: [
      { id: 'leadership', label: 'Teknoloji ve insan arasında liderlik alanı.', weights: { 'ai-product-manager': 4, 'ux-ui-designer': 1 } },
      { id: 'mastery', label: 'Derin teknik uzmanlık ve sürekli gelişim.', weights: { 'ai-engineer': 4, 'data-analyst': 2 } },
      { id: 'influence', label: 'Fikirlerimle geniş kitleleri etkileme gücü.', weights: { 'ai-content-strategist': 4, 'digital-entrepreneur': 1 } },
      { id: 'freedom', label: 'Kendi sistemimi kurma ve bağımsız çalışma özgürlüğü.', weights: { 'digital-entrepreneur': 4, 'ai-content-strategist': 1 } },
    ],
  },
]
