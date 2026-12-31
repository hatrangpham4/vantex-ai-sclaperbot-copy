(() => {
  const dictionaries = {
    en: {},
    es: {
      'Features': 'Funciones', 'Pricing': 'Precios', 'Downloads': 'Descargas', 'FAQ': 'Preguntas',
      'Get Lifetime License — $199': 'Obtener licencia de por vida — $199', 'Download App': 'Descargar app',
      'Automated Precision Scalping, Built for Serious Traders': 'Scalping automatizado y preciso para traders serios',
      'Live Strategy Preview': 'Vista previa de estrategia', 'Transparent Pricing': 'Precios transparentes',
      'Verified Buyer': 'Comprador verificado', 'Simple Onboarding': 'Configuración sencilla',
      'Back to site': 'Volver al sitio', 'Email Address': 'Correo electrónico', 'WhatsApp Number': 'Número de WhatsApp',
      'Trading account': 'Cuenta de trading', 'Optional': 'Opcional', 'Select account': 'Seleccionar cuenta',
      'Continue to Delivery Details': 'Continuar a los datos de entrega',
      'Continue to Delivery Details →': 'Continuar a los datos de entrega →',
      'Continue to Payment': 'Continuar al pago', 'Continue to Payment →': 'Continuar al pago →',
      'I accept the license, refund and privacy terms, and I understand this is software, not an investment with guaranteed returns.': 'Acepto los términos de licencia, reembolso y privacidad, y entiendo que este es software, no una inversión con rendimientos garantizados.',
      'Delivery method': 'Método de entrega', 'Email': 'Correo electrónico', 'WhatsApp': 'WhatsApp',
      'Enter a valid email address.': 'Introduce un correo electrónico válido.',
      'Enter a WhatsApp number, including its country code.': 'Introduce un número de WhatsApp con el código de país.',
      'Checkout time ran out': 'El tiempo de pago finalizó', 'Your progress is saved in this browser. Start checkout again.': 'Tu progreso se guardó en este navegador. Inicia el pago nuevamente.',
      'Need help?': '¿Necesitas ayuda?', 'Talk to us on Telegram': 'Habla con nosotros por Telegram',
      'Questions about checkout or activation? We will never ask for your password, seed phrase, or private key.': '¿Preguntas sobre el pago o la activación? Nunca te pediremos tu contraseña, frase semilla o clave privada.',
      'Submit for review': 'Enviar para revisión', 'Confirm Your Payment': 'Confirma tu pago',
      'Transaction ID (TXID)': 'ID de transacción (TXID)', 'Enter the transaction ID to continue.': 'Introduce el ID de transacción para continuar.',
      'Download for Android': 'Descargar para Android', 'Download for Windows': 'Descargar para Windows',
      'Sign up': 'Registrarse', 'Back': 'Atrás', 'Copy': 'Copiar', 'Copy value': 'Copiar valor'
    },
    fr: {
      'Features': 'Fonctionnalités', 'Pricing': 'Tarifs', 'Downloads': 'Téléchargements', 'FAQ': 'FAQ',
      'Get Lifetime License — $199': 'Obtenir la licence à vie — 199 $', 'Download App': 'Télécharger l’application',
      'Automated Precision Scalping, Built for Serious Traders': 'Scalping automatisé et précis pour les traders exigeants',
      'Live Strategy Preview': 'Aperçu de la stratégie', 'Transparent Pricing': 'Tarification transparente',
      'Verified Buyer': 'Acheteur vérifié', 'Simple Onboarding': 'Prise en main simple',
      'Back to site': 'Retour au site', 'Email Address': 'Adresse e-mail', 'WhatsApp Number': 'Numéro WhatsApp',
      'Trading account': 'Compte de trading', 'Optional': 'Facultatif', 'Select account': 'Sélectionner un compte',
      'Continue to Delivery Details': 'Continuer vers les informations de livraison',
      'Continue to Delivery Details →': 'Continuer vers les informations de livraison →',
      'Continue to Payment': 'Continuer vers le paiement', 'Continue to Payment →': 'Continuer vers le paiement →',
      'I accept the license, refund and privacy terms, and I understand this is software, not an investment with guaranteed returns.': 'J’accepte les conditions de licence, de remboursement et de confidentialité, et je comprends qu’il s’agit d’un logiciel, pas d’un investissement à rendement garanti.',
      'Delivery method': 'Mode de livraison', 'Email': 'E-mail', 'WhatsApp': 'WhatsApp',
      'Enter a valid email address.': 'Saisissez une adresse e-mail valide.',
      'Enter a WhatsApp number, including its country code.': 'Saisissez un numéro WhatsApp avec l’indicatif du pays.',
      'Checkout time ran out': 'Le délai de paiement est écoulé', 'Your progress is saved in this browser. Start checkout again.': 'Votre progression est enregistrée dans ce navigateur. Recommencez le paiement.',
      'Need help?': 'Besoin d’aide ?', 'Talk to us on Telegram': 'Contactez-nous sur Telegram',
      'Questions about checkout or activation? We will never ask for your password, seed phrase, or private key.': 'Des questions sur le paiement ou l’activation ? Nous ne demanderons jamais votre mot de passe, phrase secrète ou clé privée.',
      'Submit for review': 'Envoyer pour vérification', 'Confirm Your Payment': 'Confirmez votre paiement',
      'Transaction ID (TXID)': 'Identifiant de transaction (TXID)', 'Enter the transaction ID to continue.': 'Saisissez l’identifiant de transaction pour continuer.',
      'Download for Android': 'Télécharger pour Android', 'Sign up': 'S’inscrire', 'Back': 'Retour', 'Copy': 'Copier', 'Copy value': 'Copier la valeur'
    },
    de: {
      'Features': 'Funktionen', 'Pricing': 'Preise', 'Downloads': 'Downloads', 'FAQ': 'FAQ',
      'Get Lifetime License — $199': 'Lifetime-Lizenz erhalten — 199 $', 'Download App': 'App herunterladen',
      'Live Strategy Preview': 'Live-Strategievorschau', 'Transparent Pricing': 'Transparente Preise',
      'Verified Buyer': 'Verifizierter Käufer', 'Simple Onboarding': 'Einfacher Einstieg',
      'Back to site': 'Zurück zur Website', 'Email Address': 'E-Mail-Adresse', 'WhatsApp Number': 'WhatsApp-Nummer',
      'Trading account': 'Trading-Konto', 'Optional': 'Optional', 'Select account': 'Konto auswählen',
      'Continue to Delivery Details': 'Weiter zu den Lieferdaten', 'Continue to Delivery Details →': 'Weiter zu den Lieferdaten →',
      'Continue to Payment': 'Weiter zur Zahlung', 'Continue to Payment →': 'Weiter zur Zahlung →',
      'Delivery method': 'Liefermethode', 'Email': 'E-Mail', 'WhatsApp': 'WhatsApp',
      'Checkout time ran out': 'Die Zahlungszeit ist abgelaufen', 'Your progress is saved in this browser. Start checkout again.': 'Ihr Fortschritt wurde in diesem Browser gespeichert. Starten Sie den Checkout erneut.',
      'Need help?': 'Brauchen Sie Hilfe?', 'Talk to us on Telegram': 'Sprechen Sie mit uns auf Telegram',
      'Submit for review': 'Zur Prüfung senden', 'Confirm Your Payment': 'Zahlung bestätigen',
      'Transaction ID (TXID)': 'Transaktions-ID (TXID)', 'Enter the transaction ID to continue.': 'Geben Sie die Transaktions-ID ein, um fortzufahren.',
      'Download for Android': 'Für Android herunterladen', 'Sign up': 'Registrieren', 'Back': 'Zurück', 'Copy': 'Kopieren', 'Copy value': 'Wert kopieren'
    },
    pt: {
      'Features': 'Recursos', 'Pricing': 'Preços', 'Downloads': 'Downloads', 'FAQ': 'Perguntas',
      'Get Lifetime License — $199': 'Obter licença vitalícia — US$ 199', 'Download App': 'Baixar app',
      'Live Strategy Preview': 'Prévia da estratégia', 'Transparent Pricing': 'Preços transparentes',
      'Verified Buyer': 'Comprador verificado', 'Simple Onboarding': 'Configuração simples',
      'Back to site': 'Voltar ao site', 'Email Address': 'Endereço de e-mail', 'WhatsApp Number': 'Número do WhatsApp',
      'Trading account': 'Conta de negociação', 'Optional': 'Opcional', 'Select account': 'Selecionar conta',
      'Continue to Delivery Details': 'Continuar para dados de entrega', 'Continue to Delivery Details →': 'Continuar para dados de entrega →',
      'Continue to Payment': 'Continuar para pagamento', 'Continue to Payment →': 'Continuar para pagamento →',
      'Delivery method': 'Método de entrega', 'Email': 'E-mail', 'WhatsApp': 'WhatsApp',
      'Checkout time ran out': 'O tempo de pagamento acabou', 'Your progress is saved in this browser. Start checkout again.': 'Seu progresso foi salvo neste navegador. Inicie o pagamento novamente.',
      'Need help?': 'Precisa de ajuda?', 'Talk to us on Telegram': 'Fale conosco no Telegram',
      'Submit for review': 'Enviar para revisão', 'Confirm Your Payment': 'Confirme seu pagamento',
      'Transaction ID (TXID)': 'ID da transação (TXID)', 'Enter the transaction ID to continue.': 'Digite o ID da transação para continuar.',
      'Download for Android': 'Baixar para Android', 'Sign up': 'Cadastrar', 'Back': 'Voltar', 'Copy': 'Copiar', 'Copy value': 'Copiar valor'
    },
    ar: {
      'Features': 'الميزات', 'Pricing': 'الأسعار', 'Downloads': 'التنزيلات', 'FAQ': 'الأسئلة الشائعة',
      'Get Lifetime License — $199': 'احصل على ترخيص مدى الحياة — 199 دولارًا', 'Download App': 'تنزيل التطبيق',
      'Live Strategy Preview': 'معاينة الاستراتيجية المباشرة', 'Transparent Pricing': 'أسعار شفافة',
      'Verified Buyer': 'مشتري موثّق', 'Simple Onboarding': 'تفعيل بسيط',
      'Back to site': 'العودة إلى الموقع', 'Email Address': 'البريد الإلكتروني', 'WhatsApp Number': 'رقم واتساب',
      'Trading account': 'حساب التداول', 'Optional': 'اختياري', 'Select account': 'اختر الحساب',
      'Continue to Delivery Details': 'المتابعة إلى بيانات التسليم', 'Continue to Delivery Details →': 'المتابعة إلى بيانات التسليم ←',
      'Continue to Payment': 'المتابعة إلى الدفع', 'Continue to Payment →': 'المتابعة إلى الدفع ←',
      'Delivery method': 'طريقة التسليم', 'Email': 'البريد الإلكتروني', 'WhatsApp': 'واتساب',
      'Checkout time ran out': 'انتهى وقت الدفع', 'Your progress is saved in this browser. Start checkout again.': 'تم حفظ تقدمك في هذا المتصفح. ابدأ عملية الدفع مرة أخرى.',
      'Need help?': 'هل تحتاج إلى مساعدة؟', 'Talk to us on Telegram': 'تحدث معنا على تيليجرام',
      'Submit for review': 'إرسال للمراجعة', 'Confirm Your Payment': 'تأكيد الدفع',
      'Transaction ID (TXID)': 'معرّف المعاملة (TXID)', 'Enter the transaction ID to continue.': 'أدخل معرّف المعاملة للمتابعة.',
      'Download for Android': 'تنزيل لأندرويد', 'Sign up': 'إنشاء حساب', 'Back': 'رجوع', 'Copy': 'نسخ', 'Copy value': 'نسخ القيمة'
    },
    it: {
      'Features': 'Funzionalità', 'Pricing': 'Prezzi', 'Downloads': 'Download', 'FAQ': 'Domande',
      'Get Lifetime License — $199': 'Ottieni licenza a vita — $199', 'Download App': 'Scarica app',
      'Live Strategy Preview': 'Anteprima strategia', 'Transparent Pricing': 'Prezzi trasparenti',
      'Verified Buyer': 'Acquirente verificato', 'Simple Onboarding': 'Attivazione semplice',
      'Back to site': 'Torna al sito', 'Email Address': 'Indirizzo e-mail', 'WhatsApp Number': 'Numero WhatsApp',
      'Trading account': 'Account di trading', 'Optional': 'Opzionale', 'Select account': 'Seleziona account',
      'Continue to Delivery Details': 'Continua ai dati di consegna', 'Continue to Delivery Details →': 'Continua ai dati di consegna →',
      'Continue to Payment': 'Continua al pagamento', 'Continue to Payment →': 'Continua al pagamento →',
      'Delivery method': 'Metodo di consegna', 'Email': 'E-mail', 'WhatsApp': 'WhatsApp',
      'Checkout time ran out': 'Il tempo di pagamento è scaduto', 'Your progress is saved in this browser. Start checkout again.': 'I tuoi progressi sono salvati nel browser. Ricomincia il pagamento.',
      'Need help?': 'Hai bisogno di aiuto?', 'Talk to us on Telegram': 'Parla con noi su Telegram',
      'Submit for review': 'Invia per revisione', 'Confirm Your Payment': 'Conferma il pagamento',
      'Transaction ID (TXID)': 'ID transazione (TXID)', 'Enter the transaction ID to continue.': 'Inserisci l’ID della transazione per continuare.',
      'Download for Android': 'Scarica per Android', 'Sign up': 'Registrati', 'Back': 'Indietro', 'Copy': 'Copia', 'Copy value': 'Copia valore'
    },
    ru: {
      'Features': 'Возможности', 'Pricing': 'Цены', 'Downloads': 'Загрузки', 'FAQ': 'Вопросы',
      'Get Lifetime License — $199': 'Получить пожизненную лицензию — $199', 'Download App': 'Скачать приложение',
      'Live Strategy Preview': 'Предпросмотр стратегии', 'Transparent Pricing': 'Прозрачные цены',
      'Verified Buyer': 'Проверенный покупатель', 'Simple Onboarding': 'Простая настройка',
      'Back to site': 'Назад на сайт', 'Email Address': 'Адрес электронной почты', 'WhatsApp Number': 'Номер WhatsApp',
      'Trading account': 'Торговый счет', 'Optional': 'Необязательно', 'Select account': 'Выберите счет',
      'Continue to Delivery Details': 'Перейти к данным доставки', 'Continue to Delivery Details →': 'Перейти к данным доставки →',
      'Continue to Payment': 'Перейти к оплате', 'Continue to Payment →': 'Перейти к оплате →',
      'Delivery method': 'Способ получения', 'Email': 'Электронная почта', 'WhatsApp': 'WhatsApp',
      'Checkout time ran out': 'Время оплаты истекло', 'Your progress is saved in this browser. Start checkout again.': 'Ваш прогресс сохранен в браузере. Начните оплату снова.',
      'Need help?': 'Нужна помощь?', 'Talk to us on Telegram': 'Свяжитесь с нами в Telegram',
      'Submit for review': 'Отправить на проверку', 'Confirm Your Payment': 'Подтвердите оплату',
      'Transaction ID (TXID)': 'ID транзакции (TXID)', 'Enter the transaction ID to continue.': 'Введите ID транзакции, чтобы продолжить.',
      'Download for Android': 'Скачать для Android', 'Sign up': 'Регистрация', 'Back': 'Назад', 'Copy': 'Копировать', 'Copy value': 'Копировать значение'
    }
  };

  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
  let locale = 'en';
  for (const browserLanguage of browserLanguages) {
    const code = browserLanguage.toLowerCase().split('-')[0];
    if (dictionaries[code]) {
      locale = code;
      break;
    }
  }

  document.documentElement.lang = locale;
  document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';

  if (locale === 'en') return;
  const translations = dictionaries[locale];

  function translateNode(node) {
    if (node.nodeType !== Node.TEXT_NODE) return;
    const text = node.textContent.replace(/\s+/g, ' ').trim();
    if (translations[text]) node.textContent = node.textContent.replace(text, translations[text]);
  }

  function translateDocument() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(translateNode);

    document.querySelectorAll('[placeholder]').forEach((element) => {
      const placeholder = element.getAttribute('placeholder');
      if (translations[placeholder]) element.setAttribute('placeholder', translations[placeholder]);
    });
    document.querySelectorAll('[aria-label]').forEach((element) => {
      const label = element.getAttribute('aria-label');
      if (translations[label]) element.setAttribute('aria-label', translations[label]);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', translateDocument);
  } else {
    translateDocument();
  }
})();
