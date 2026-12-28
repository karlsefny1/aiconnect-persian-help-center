// Structured, truthful dataset for Saeed Shadkam's AI services help center.
// Facts only: no invented clients, rates, or years of experience.

export const PROFILE = {
  name: 'Saeed Shadkam',
  nameFa: 'سعید شادکام',
  title: 'AI Engineer',
  titleFa: 'مهندس هوش مصنوعی',
  location: 'Tehran, Iran (remote)',
  locationFa: 'تهران، ایران (دورکاری)',
  freelanceSince: 'March 2026',
  github: 'https://github.com/karlsefny1',
  skills: ['Python', 'PyTorch', 'NLP', 'FastAPI', 'Docker', 'Linux', 'scikit-learn', 'SQL', 'algorithms', 'databases', 'software engineering', 'Arduino/embedded', 'VHDL/FPGA'],
};

export const SERVICES = [
  {
    id: 'chatbots-rag',
    name: 'Chatbots, RAG and LLM agents',
    nameFa: 'چت‌بات، RAG و ایجنت‌های LLM',
    description: 'Chat assistants grounded in your own documents and data, with retrieval, tool calling and evaluation.',
    descriptionFa: 'دستیار چت مبتنی بر اسناد و داده‌های خودتان، با بازیابی اطلاعات، فراخوانی ابزار و ارزیابی کیفیت پاسخ.',
    tags: ['chatbot', 'rag', 'llm', 'agent', 'چت‌بات', 'ایجنت'],
  },
  {
    id: 'persian-nlp',
    name: 'NLP and Persian text processing',
    nameFa: 'پردازش زبان طبیعی و متن فارسی',
    description: 'Persian text classification, homograph disambiguation, diacritic insertion and text-to-speech pipelines.',
    descriptionFa: 'طبقه‌بندی متن فارسی، رفع ابهام هم‌نگاره‌ها، اعراب‌گذاری و پایپ‌لاین تبدیل متن به گفتار.',
    tags: ['nlp', 'persian', 'farsi', 'tts', 'bert', 'فارسی', 'متن', 'گفتار'],
  },
  {
    id: 'ml-models',
    name: 'Machine learning models',
    nameFa: 'مدل‌های یادگیری ماشین',
    description: 'Classification, regression and prediction models with PyTorch and scikit-learn, evaluated honestly.',
    descriptionFa: 'مدل‌های طبقه‌بندی، رگرسیون و پیش‌بینی با PyTorch و scikit-learn، با ارزیابی شفاف.',
    tags: ['ml', 'machine learning', 'pytorch', 'prediction', 'یادگیری ماشین', 'مدل'],
  },
  {
    id: 'fastapi-backend',
    name: 'FastAPI backends and AI APIs',
    nameFa: 'بک‌اند FastAPI و API هوش مصنوعی',
    description: 'Production APIs that serve AI models, containerized with Docker for CPU or GPU.',
    descriptionFa: 'API تولیدی برای سرو مدل‌های هوش مصنوعی، کانتینری‌شده با Docker برای CPU یا GPU.',
    tags: ['fastapi', 'api', 'backend', 'docker', 'بک‌اند'],
  },
  {
    id: 'automation-data',
    name: 'Python automation and data analysis',
    nameFa: 'اتوماسیون پایتون و تحلیل داده',
    description: 'Scripts, data pipelines, SQL and analysis that remove repetitive manual work.',
    descriptionFa: 'اسکریپت، پایپ‌لاین داده، SQL و تحلیل برای حذف کارهای تکراری دستی.',
    tags: ['automation', 'python', 'data', 'sql', 'اتوماسیون', 'داده'],
  },
];

export const PROJECTS = [
  {
    id: 'persian-tts',
    name: 'Persian Homograph-Aware Text-to-Speech Pipeline',
    nameFa: 'پایپ‌لاین تبدیل متن به گفتار فارسی با رفع ابهام هم‌نگاره',
    description:
      'End-to-end Persian TTS: fine-tuned BERT homograph classifier, context-aware diacritic insertion, fine-tuned Chatterbox TTS, Docker CPU/GPU execution, input chunking, validation and automated tests.',
    descriptionFa:
      'تبدیل متن به گفتار فارسی سرتاسری: طبقه‌بند هم‌نگاره مبتنی بر BERT فاین‌تیون‌شده، اعراب‌گذاری حساس به بافت، مدل Chatterbox TTS فاین‌تیون‌شده، اجرای Docker روی CPU/GPU، تکه‌بندی ورودی، اعتبارسنجی و تست خودکار.',
    stack: ['Python', 'PyTorch', 'BERT', 'Chatterbox TTS', 'Docker'],
    tags: ['tts', 'persian', 'bert', 'nlp', 'فارسی', 'گفتار'],
  },
  {
    id: 'trigram-lm',
    name: 'Character-Level Language Model',
    nameFa: 'مدل زبانی سطح کاراکتر',
    description:
      'Character-level trigram language models built both statistically and as an MLP in PyTorch, covering embeddings, forward/backward propagation and loss optimization.',
    descriptionFa:
      'مدل‌های زبانی تری‌گرام سطح کاراکتر، هم آماری و هم MLP در PyTorch، شامل امبدینگ، انتشار رو به جلو/عقب و بهینه‌سازی خطا.',
    stack: ['Python', 'PyTorch'],
    tags: ['language model', 'pytorch', 'mlp', 'مدل زبانی'],
  },
  {
    id: 'bank-prediction',
    name: 'Bank Term Deposit Subscription Prediction',
    nameFa: 'پیش‌بینی اشتراک سپرده مدت‌دار بانکی',
    description:
      'Binary classification model predicting whether a bank customer subscribes to a term deposit, built with scikit-learn.',
    descriptionFa:
      'مدل طبقه‌بندی دودویی برای پیش‌بینی اشتراک سپرده مدت‌دار مشتریان بانک، ساخته‌شده با scikit-learn.',
    stack: ['Python', 'scikit-learn'],
    tags: ['classification', 'bank', 'scikit-learn', 'بانک', 'طبقه‌بندی'],
  },
];

export const FAQ = [
  {
    id: 'who',
    question: 'Who is Saeed Shadkam?',
    questionFa: 'سعید شادکام کیست؟',
    answer:
      'Saeed Shadkam is an AI engineer based in Tehran, Iran, working remotely. He has done freelance AI/ML work since March 2026 and builds with Python, PyTorch, NLP and FastAPI.',
    answerFa:
      'سعید شادکام مهندس هوش مصنوعی ساکن تهران است و دورکاری کار می‌کند. از مارس ۲۰۲۶ کار فریلنسری هوش مصنوعی انجام می‌دهد و با Python، PyTorch، NLP و FastAPI می‌سازد.',
    tags: ['who', 'about', 'saeed', 'کیست', 'درباره'],
  },
  {
    id: 'services',
    question: 'What services does Saeed offer?',
    questionFa: 'سعید چه خدماتی ارائه می‌دهد؟',
    answer:
      'Chatbots/RAG/LLM agents, NLP and Persian text processing, machine learning models, FastAPI backends and AI APIs, and Python automation/data analysis.',
    answerFa:
      'چت‌بات و RAG و ایجنت LLM، پردازش زبان طبیعی و متن فارسی، مدل‌های یادگیری ماشین، بک‌اند FastAPI و API هوش مصنوعی، و اتوماسیون پایتون و تحلیل داده.',
    tags: ['services', 'offer', 'خدمات'],
  },
  {
    id: 'persian-tts',
    question: 'What is the Persian TTS project?',
    questionFa: 'پروژه تبدیل متن به گفتار فارسی چیست؟',
    answer:
      'An end-to-end Persian text-to-speech pipeline: a fine-tuned BERT classifier resolves homographs (words spelled the same but pronounced differently), context-aware diacritics are inserted, and a fine-tuned Chatterbox TTS model speaks the result. It runs in Docker on CPU or GPU with chunking, validation and automated tests.',
    answerFa:
      'یک پایپ‌لاین سرتاسری تبدیل متن به گفتار فارسی: طبقه‌بند BERT فاین‌تیون‌شده ابهام هم‌نگاره‌ها را رفع می‌کند، اعراب حساس به بافت اضافه می‌شود و مدل Chatterbox TTS فاین‌تیون‌شده متن را می‌خواند. با Docker روی CPU یا GPU اجرا می‌شود و تکه‌بندی، اعتبارسنجی و تست خودکار دارد.',
    tags: ['tts', 'persian', 'homograph', 'bert', 'فارسی', 'گفتار', 'هم‌نگاره'],
  },
  {
    id: 'stack',
    question: 'What is Saeed\u2019s tech stack?',
    questionFa: 'استک فنی سعید چیست؟',
    answer:
      'Python, PyTorch, NLP/Transformers, FastAPI, Docker, Linux, scikit-learn and SQL, plus algorithms, databases, software engineering, Arduino/embedded and VHDL/FPGA.',
    answerFa:
      'Python، PyTorch، NLP و ترنسفورمرها، FastAPI، Docker، Linux، scikit-learn و SQL، به‌علاوه الگوریتم، پایگاه داده، مهندسی نرم‌افزار، آردوینو و VHDL/FPGA.',
    tags: ['stack', 'skills', 'python', 'pytorch', 'مهارت', 'استک'],
  },
  {
    id: 'remote',
    question: 'Does Saeed work remotely / where is he based?',
    questionFa: 'سعید دورکاری کار می‌کند؟ کجا ساکن است؟',
    answer: 'Yes. Saeed is based in Tehran, Iran and works remotely with international and Iranian clients.',
    answerFa: 'بله. سعید ساکن تهران است و با مشتریان داخلی و بین‌المللی دورکاری کار می‌کند.',
    tags: ['remote', 'location', 'tehran', 'دورکاری', 'تهران'],
  },
  {
    id: 'github',
    question: 'Where can I see Saeed\u2019s code?',
    questionFa: 'کدهای سعید را کجا می‌توانم ببینم؟',
    answer: 'On GitHub: https://github.com/karlsefny1',
    answerFa: 'در گیت‌هاب: https://github.com/karlsefny1',
    tags: ['github', 'code', 'گیت‌هاب', 'کد'],
  },
  {
    id: 'start',
    question: 'How do I start a project with Saeed?',
    questionFa: 'چطور پروژه‌ای با سعید شروع کنم؟',
    answer:
      'Describe your problem and what success looks like. Saeed will propose the simplest solution that solves it, with concrete steps, deliverables and a realistic timeline before any commitment.',
    answerFa:
      'مسئله‌تان و نتیجه مطلوب را توضیح دهید. سعید ساده‌ترین راه‌حلی را که مسئله را حل می‌کند، با گام‌ها، خروجی‌ها و زمان‌بندی واقع‌بینانه پیشنهاد می‌دهد، پیش از هر تعهدی.',
    tags: ['start', 'hire', 'project', 'شروع', 'پروژه', 'همکاری'],
  },
  {
    id: 'aiconnect',
    question: 'What is this AI chat / how does AI Connect work here?',
    questionFa: 'این چت هوش مصنوعی چیست و چطور کار می‌کند؟',
    answer:
      'This page uses TensorPass AI Connect: the chat answers on your own AI account (ChatGPT, Claude, Gemini, etc. via AI Wallet) and reads Saeed\u2019s services, projects and FAQ through a local MCP server, so answers are grounded in real data instead of guesses.',
    answerFa:
      'این صفحه از TensorPass AI Connect استفاده می‌کند: چت با حساب هوش مصنوعی خودتان (ChatGPT، Claude، Gemini و غیره از طریق AI Wallet) پاسخ می‌دهد و خدمات، پروژه‌ها و پرسش‌های متداول سعید را از یک سرور MCP می‌خواند تا پاسخ‌ها بر داده واقعی استوار باشند.',
    tags: ['aiconnect', 'tensorpass', 'chat', 'mcp', 'چت'],
  },
];

function normalize(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/[ي]/g, 'ی')
    .replace(/[ك]/g, 'ک')
    .replace(/[\u064b-\u0652]/g, '')
    .trim();
}

function scoreEntry(entry, queryTokens) {
  const haystack = normalize(
    [entry.question, entry.questionFa, entry.answer, entry.answerFa, entry.name, entry.nameFa, entry.description, entry.descriptionFa, ...(entry.tags ?? [])]
      .filter(Boolean)
      .join(' '),
  );
  let score = 0;
  for (const token of queryTokens) {
    if (token.length < 2) continue;
    if (haystack.includes(token)) score += token.length >= 4 ? 2 : 1;
  }
  return score;
}

/** Search FAQ entries by free-text query (Persian or English). Empty query returns all. */
export function searchFaq(query = '', limit = 5) {
  const q = normalize(query);
  if (!q) return FAQ.slice(0, limit);
  const tokens = q.split(/\s+/);
  return FAQ.map((entry) => ({ entry, score: scoreEntry(entry, tokens) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry);
}

export function getServices() {
  return SERVICES;
}

export function getProjects() {
  return PROJECTS;
}

export function getProfile() {
  return PROFILE;
}
