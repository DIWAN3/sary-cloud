(() => {
  'use strict';

  const translations = {
    ar: {
      navFeatures:'المميزات', navPlans:'الخطط', navTemplates:'القوالب', loginDiscord:'الدخول عبر Discord',
      heroEyebrow:'منصة إدارة مجتمعات Discord', heroTitle:'ابنِ مجتمعك.<br><span>وأدره بثقة.</span>',
      heroLead:'قوالب سيرفرات فعلية، أدوات تنظيم، ولوحة تحكم واحدة تساعدك تبدأ بسرعة وتكبر براحتك.',
      startFree:'ابدأ مجاناً', comparePlans:'قارن الخطط', heroPoint1:'لا تحتاج تثبيت برنامج', heroPoint2:'إعداد من المتصفح', heroPoint3:'عربي · English · Español',
      chipTemplates:'قوالب جاهزة', chipSafe:'إعداد آمن', featuresEyebrow:'كل أدواتك في مكان واحد', featuresTitle:'من الفكرة إلى سيرفر جاهز',
      featuresLead:'أنشئ الهيكل الأساسي، اختر قنواتك، واضبط تجربة الأعضاء من لوحة تحكم موحدة.',
      feature1Title:'قوالب فعلية', feature1Text:'إنشاء تصنيفات وقنوات نصية وصوتية ورتب مباشرة داخل Discord. لا نحذف قنواتك الموجودة.',
      feature2Title:'لوحة تحكم', feature2Text:'اختر السيرفر، راقب حالة البوت، واضبط الترحيب والإعدادات وسجل العمليات.',
      feature3Title:'ثلاث لغات', feature3Text:'استخدم المنصة بالعربية أو الإنجليزية أو الإسبانية، مع حفظ اللغة التي تختارها.',
      feature4Title:'مجاني ومدفوع', feature4Text:'ابدأ بالخطة المجانية، وانتقل إلى PRO عند حاجتك للمزيد من القوالب وحدود أعلى.',
      templatesEyebrow:'ابدأ من قالب', templatesTitle:'قوالب مصممة لاستخدام حقيقي', viewTemplates:'عرض القوالب في لوحة التحكم ←',
      tplCommunity:'مجتمع وتواصل', tplCommunityText:'قوانين، ترحيب، دردشة، اقتراحات ومساعدة.', tplGaming:'الألعاب والقيمنق', tplGamingText:'قنوات ألعاب، البحث عن فريق وغرف صوتية.',
      tplEducation:'التعليم والدراسة', tplEducationText:'مواد، مصادر، أسئلة ومجموعات دراسة.', tplSupport:'الدعم وخدمة العملاء', tplSupportText:'مركز مساعدة وفريق دعم وطلبات منظمة.', tplCreator:'صانع محتوى', tplCreatorText:'بث مباشر وجدول نشر ومجتمع للمتابعين.', freeLabel:'مجاني',
      ctaEyebrow:'جاهز تبدأ؟', ctaTitle:'سيرفرك القادم يبدأ من هنا', ctaText:'سجل دخولك باستخدام Discord وابدأ بتجهيز سيرفرك.', connectDiscord:'اربط Discord الآن', footerText:'منصة مستقلة لإدارة مجتمعات Discord.', privacy:'الخصوصية',
      backHome:'العودة للرئيسية', plansEyebrow:'خطط بسيطة وواضحة', plansTitle:'اختر الخطة المناسبة لك', plansLead:'ابدأ مجاناً، وطوّر خطتك عندما تحتاج إلى مزايا إضافية.',
      freeDesc:'للسيرفرات الصغيرة والبداية السريعة.', forever:'للأبد', freeFeature1:'12 قالباً مجانياً للاستخدامات الشائعة', freeFeature2:'إدارة سيرفرين', freeFeature3:'إعداد القنوات والتصنيفات والرتب', freeFeature4:'رسالة ترحيب حتى 100 حرف', freeFeature5:'آخر 50 عملية في السجل',
      proDesc:'للمجتمعات التي تحتاج أدوات وحدوداً أكبر.', configurePrice:'يتم تحديد السعر عند ربط بوابة الدفع', proFeature1:'جميع القوالب العشرين: 12 مجانية و8 PRO', proFeature2:'إدارة حتى 10 سيرفرات', proFeature3:'رسائل ترحيب حتى 1500 حرف', proFeature4:'سجل حتى 500 عملية', proFeature5:'أولوية الوصول إلى الميزات الجديدة', subscribePro:'اشترك في PRO',
      billingSetupNote:'الدفع يتطلب ربط Stripe وإضافة سعر الاشتراك من لوحة Stripe.', pricingFootnote:'الميزات المدفوعة مقفلة حتى تفعيل الدفع. لن يتم تحصيل أي مبلغ قبل إعداد Stripe.',
      privacyEyebrow:'معلومات المنصة', privacyTitle:'الخصوصية والبيانات', privacyP1:'تستخدم SARY CLOUD تسجيل الدخول عبر Discord لعرض السيرفرات التي يملك المستخدم صلاحية إدارتها. لا نطلب كلمة مرور Discord.',
      privacyP2:'تُحفظ بيانات الحساب الأساسية وإعدادات السيرفر وسجل العمليات في قاعدة بيانات المنصة. تحفظ جلسة الدخول على الخادم وتستخدم ملفات تعريف ارتباط آمنة عند النشر عبر HTTPS.',
      privacyP3:'لا تشارك رمز البوت أو مفاتيح Stripe أو أسرار الجلسة مع أي شخص. على مالك المنصة ضبط صلاحيات الوصول وحذف بيانات المستخدمين وفق سياسة الخصوصية والقوانين المعمول بها.', privacyP4:'هذه وثيقة تمهيدية ويجب مراجعتها قانونياً وتحديثها قبل إطلاق المنصة تجارياً.',
      logout:'تسجيل الخروج', workspace:'مساحة العمل', overview:'نظرة عامة', templates:'القوالب', welcome:'الترحيب', activity:'سجل العمليات', plans:'الخطط والاشتراك', upgradeHint:'ارفع خطتك للحصول على المزيد', seePlans:'عرض الخطط ←',
      dashboardEyebrow:'مساحة إدارة السيرفرات', dashboardTitle:'لوحة التحكم', dashboardLead:'تحكم بسيرفراتك وقوالبك من مكان واحد.', checkingBot:'جارٍ فحص اتصال البوت', managedServers:'السيرفرات المتاحة', managedServersSub:'السيرفرات التي تملك صلاحية إدارتها', currentPlan:'خطتك الحالية', botConnection:'اتصال البوت', botConnectionSub:'حالة اتصال خدمة SARY',
      chooseServer:'اختر السيرفر', chooseServerText:'اختر سيرفراً لإدارة القوالب والإعدادات.', refresh:'تحديث', loadingServers:'جارٍ تحميل السيرفرات...', selectedServerText:'السيرفر المحدد حالياً', selected:'محدد', applyTemplate:'تطبيق قالب', configureWelcome:'إعداد الترحيب', viewActivity:'عرض السجل', addBot:'إضافة البوت',
      availableTemplates:'القوالب المتاحة', realTemplateDescription:'هذه القوالب تنشئ قنوات وتصنيفات ورتب فعلية داخل السيرفر.', selectServerFirst:'اختر سيرفراً أولاً', loadingTemplates:'جارٍ تحميل القوالب...', welcomeExample:'أهلاً {user} في {server}!', welcomeSettings:'إعداد رسالة الترحيب', welcomeSettingsText:'يرسل البوت رسالة تلقائية عند انضمام عضو جديد.',
      enableWelcome:'تفعيل الترحيب', enableWelcomeSub:'إرسال رسالة عند دخول عضو جديد', targetChannel:'قناة الترحيب', selectChannel:'اختر قناة نصية', welcomeMessage:'نص الرسالة', welcomePlaceholder:'استخدم {user} للإشارة إلى العضو الجديد.', saveSettings:'حفظ الإعدادات', welcomeIntentNote:'يتطلب تشغيل الترحيب تفعيل Server Members Intent في Discord Developer Portal.',
      activityLog:'سجل العمليات', activityLogText:'آخر تغييرات لوحة التحكم على السيرفر المحدد.', activityAction:'العملية', activityDetails:'التفاصيل', activityDate:'التاريخ', selectServerLog:'اختر سيرفراً لعرض السجل.', freePlan:'مجاني', proPlan:'PRO', botOnline:'البوت متصل', botOffline:'البوت غير متصل',
      noServers:'لم نعثر على سيرفرات تملك صلاحية إدارتها.', noBot:'البوت غير مضاف', botAdded:'البوت مضاف', selectThis:'اختيار السيرفر', selectedNow:'السيرفر المحدد', locked:'متاح في PRO', apply:'تطبيق القالب', categoryCount:'تصنيف', channelCount:'قناة', roleCount:'رتبة',
      applyConfirm:'سيضيف هذا القالب قنوات وتصنيفات ورتباً ناقصة فقط، ولن يحذف الموجود. هل تريد المتابعة؟', applying:'جارٍ تطبيق القالب...', applied:'تم تطبيق القالب بنجاح.', applyFailed:'تعذر تطبيق القالب.', needBot:'أضف البوت إلى السيرفر أولاً.', needServer:'اختر سيرفراً أولاً.', saveOk:'تم حفظ الإعدادات.', saveFailed:'تعذر حفظ الإعدادات.',
      loadFailed:'تعذر تحميل البيانات. حدّث الصفحة أو سجل الدخول مجدداً.', loginRequired:'يجب تسجيل الدخول عبر Discord أولاً.', logoutFailed:'تعذر تسجيل الخروج.', checkoutFailed:'تعذر فتح صفحة الدفع.', checkoutUnavailable:'الدفع غير مفعّل بعد. يحتاج مالك المنصة إلى إعداد Stripe.', noLogs:'لا توجد عمليات مسجلة بعد.', noChannels:'لا توجد قنوات نصية متاحة.',
      templateCommunityDesc:'سيرفر اجتماعي متكامل مع البداية والقوانين والمجتمع والمساعدة.', templateGamingDesc:'مجتمع ألعاب مع غرف فرق وقنوات ألعاب ومقاطع وبطولات.', templateEducationDesc:'مساحة دراسة مع المواد والمصادر والواجبات وغرف دراسة.', templateSupportDesc:'مركز دعم مع أسئلة شائعة وفريق خاص وقنوات متابعة.', templateCreatorDesc:'استوديو لصناع المحتوى مع البث وجدول النشر ومجتمع المتابعين.',
      action_template_applied:'تم تطبيق قالب', action_welcome_updated:'تم تحديث الترحيب',
      language:'اللغة', templateWarning:'القنوات الخاصة تُقفل تلقائياً، لكن عليك إسناد رتب الفريق الجديدة للأشخاص المناسبين. لا يمنح البوت أي رتبة صلاحيات إدارية تلقائياً.',
      serverLimit:'حد السيرفرات في خطتك', plansLimit:'الحد المسموح', upgrade:'الترقية إلى PRO'
    },
    en: {
      navFeatures:'Features', navPlans:'Plans', navTemplates:'Templates', loginDiscord:'Continue with Discord', heroEyebrow:'Discord community management', heroTitle:'Build your community.<br><span>Manage it with confidence.</span>',
      heroLead:'Real server templates, practical tools and one dashboard to help you launch faster and grow comfortably.', startFree:'Start for free', comparePlans:'Compare plans', heroPoint1:'No software installation', heroPoint2:'Browser-based setup', heroPoint3:'Arabic · English · Spanish', chipTemplates:'Ready templates', chipSafe:'Safe setup',
      featuresEyebrow:'Everything in one place', featuresTitle:'From idea to a ready server', featuresLead:'Create your server structure, choose channels and configure member experience from one dashboard.', feature1Title:'Real templates', feature1Text:'Create Discord categories, text and voice channels, and roles. Existing channels are never deleted.', feature2Title:'Dashboard', feature2Text:'Select a server, check bot status, configure welcome messages and review the activity log.', feature3Title:'Three languages', feature3Text:'Use the platform in Arabic, English or Spanish, with your preference saved.', feature4Title:'Free and paid', feature4Text:'Start on Free and upgrade to PRO for more templates and higher limits.',
      templatesEyebrow:'Start with a template', templatesTitle:'Templates built for real use', viewTemplates:'Explore templates in the dashboard →', tplCommunity:'Community Hub', tplCommunityText:'Rules, welcome, chat, suggestions and help.', tplGaming:'Gaming Community', tplGamingText:'Game rooms, looking for group and voice channels.', tplEducation:'Education & Study', tplEducationText:'Subjects, resources, questions and study groups.', tplSupport:'Support Center', tplSupportText:'Help center, support team and organized requests.', tplCreator:'Creator Studio', tplCreatorText:'Live streams, a publishing calendar and a follower community.', freeLabel:'Free',
      ctaEyebrow:'Ready to begin?', ctaTitle:'Your next server starts here', ctaText:'Sign in with Discord and start setting up your server.', connectDiscord:'Connect Discord', footerText:'An independent platform for Discord communities.', privacy:'Privacy', backHome:'Back to home', plansEyebrow:'Simple, clear plans', plansTitle:'Choose the right plan', plansLead:'Start free and upgrade when you need more features.',
      freeDesc:'For small servers and quick starts.', forever:'forever', freeFeature1:'12 free templates for popular server types', freeFeature2:'Manage 2 servers', freeFeature3:'Create channels, categories and roles', freeFeature4:'Welcome message up to 100 characters', freeFeature5:'Latest 50 activity records', proDesc:'For communities that need more tools and higher limits.', configurePrice:'Price is set when payment is connected', proFeature1:'All 20 templates: 12 Free + 8 PRO', proFeature2:'Manage up to 10 servers', proFeature3:'Welcome messages up to 1,500 characters', proFeature4:'Up to 500 activity records', proFeature5:'Priority access to new features', subscribePro:'Subscribe to PRO', billingSetupNote:'Payments require Stripe and a subscription price configured in the Stripe dashboard.', pricingFootnote:'Paid features remain locked until payments are configured. No charge is made before Stripe is enabled.',
      privacyEyebrow:'Platform information', privacyTitle:'Privacy and data', privacyP1:'SARY CLOUD uses Discord sign-in to list servers the user can manage. We never ask for a Discord password.', privacyP2:'Basic account data, server settings and activity logs are stored in the platform database. Sessions stay server-side and secure cookies are used over HTTPS.', privacyP3:'Never share bot tokens, Stripe keys or session secrets. The platform owner must manage access and data deletion under applicable privacy rules.', privacyP4:'This is a starter policy and must be legally reviewed and updated before commercial launch.',
      logout:'Log out', workspace:'Workspace', overview:'Overview', templates:'Templates', welcome:'Welcome', activity:'Activity log', plans:'Plans & billing', upgradeHint:'Upgrade for more features', seePlans:'View plans →', dashboardEyebrow:'Server management workspace', dashboardTitle:'Dashboard', dashboardLead:'Manage servers, templates and settings in one place.', checkingBot:'Checking bot connection', managedServers:'Available servers', managedServersSub:'Servers where you can manage settings', currentPlan:'Current plan', botConnection:'Bot connection', botConnectionSub:'SARY service connection status', chooseServer:'Choose a server', chooseServerText:'Select a server to manage templates and settings.', refresh:'Refresh', loadingServers:'Loading servers...', selectedServerText:'Currently selected server', selected:'Selected', applyTemplate:'Apply template', configureWelcome:'Configure welcome', viewActivity:'View activity', addBot:'Add bot',
      availableTemplates:'Available templates', realTemplateDescription:'These templates create real channels, categories and roles in your Discord server.', selectServerFirst:'Select a server first', loadingTemplates:'Loading templates...', welcomeExample:'Welcome {user} to {server}!', welcomeSettings:'Welcome message settings', welcomeSettingsText:'The bot sends an automatic message when a new member joins.', enableWelcome:'Enable welcome', enableWelcomeSub:'Send a message when a member joins', targetChannel:'Welcome channel', selectChannel:'Select a text channel', welcomeMessage:'Message text', welcomePlaceholder:'Use {user} to mention the new member.', saveSettings:'Save settings', welcomeIntentNote:'Welcome messages require Server Members Intent in the Discord Developer Portal.', activityLog:'Activity log', activityLogText:'Recent dashboard changes for the selected server.', activityAction:'Action', activityDetails:'Details', activityDate:'Date', selectServerLog:'Select a server to view its log.', freePlan:'Free', proPlan:'PRO', botOnline:'Bot online', botOffline:'Bot offline', noServers:'No servers with management permissions were found.', noBot:'Bot not added', botAdded:'Bot added', selectThis:'Select server', selectedNow:'Selected', locked:'Available on PRO', apply:'Apply template', categoryCount:'categories', channelCount:'channels', roleCount:'roles',
      applyConfirm:'This template adds missing categories, channels and roles only. Existing items are not deleted. Continue?', applying:'Applying template...', applied:'Template applied successfully.', applyFailed:'Could not apply the template.', needBot:'Add the bot to this server first.', needServer:'Select a server first.', saveOk:'Settings saved.', saveFailed:'Could not save settings.', loadFailed:'Could not load data. Refresh or sign in again.', loginRequired:'Please sign in with Discord first.', logoutFailed:'Could not log out.', checkoutFailed:'Could not open checkout.', checkoutUnavailable:'Payments are not configured. The platform owner must connect Stripe.', noLogs:'No activity recorded yet.', noChannels:'No text channels available.',
      templateCommunityDesc:'A social server with onboarding, rules, community and help.', templateGamingDesc:'A gaming community with game rooms, LFG, clips and tournaments.', templateEducationDesc:'A learning space with subjects, resources, assignments and study rooms.', templateSupportDesc:'A support center with FAQ, private team space and request tracking.', templateCreatorDesc:'A creator studio with live streams, a publishing schedule and follower community.', action_template_applied:'Template applied', action_welcome_updated:'Welcome settings updated', language:'Language', templateWarning:'Only new items are created. Review permissions after applying.', serverLimit:'Server limit on your plan', plansLimit:'Allowed limit', upgrade:'Upgrade to PRO'
    },
    es: {
      navFeatures:'Funciones', navPlans:'Planes', navTemplates:'Plantillas', loginDiscord:'Continuar con Discord', heroEyebrow:'Gestión de comunidades de Discord', heroTitle:'Crea tu comunidad.<br><span>Adminístrala con confianza.</span>',
      heroLead:'Plantillas reales, herramientas prácticas y un panel para iniciar rápido y crecer con comodidad.', startFree:'Empieza gratis', comparePlans:'Comparar planes', heroPoint1:'Sin instalar programas', heroPoint2:'Configuración desde el navegador', heroPoint3:'Árabe · Inglés · Español', chipTemplates:'Plantillas listas', chipSafe:'Configuración segura',
      featuresEyebrow:'Todo en un solo lugar', featuresTitle:'De una idea a un servidor listo', featuresLead:'Crea la estructura, elige canales y configura la experiencia desde un solo panel.', feature1Title:'Plantillas reales', feature1Text:'Crea categorías, canales de texto y voz y roles en Discord. Nunca se eliminan los canales existentes.', feature2Title:'Panel de control', feature2Text:'Elige un servidor, revisa el bot, configura bienvenida y consulta el registro de actividad.', feature3Title:'Tres idiomas', feature3Text:'Usa la plataforma en árabe, inglés o español y guarda tu preferencia.', feature4Title:'Gratis y de pago', feature4Text:'Empieza gratis y pasa a PRO para obtener más plantillas y límites mayores.',
      templatesEyebrow:'Empieza con una plantilla', templatesTitle:'Plantillas para uso real', viewTemplates:'Ver plantillas en el panel →', tplCommunity:'Comunidad', tplCommunityText:'Reglas, bienvenida, chat, sugerencias y ayuda.', tplGaming:'Comunidad Gaming', tplGamingText:'Canales de juegos, búsqueda de equipo y voz.', tplEducation:'Educación y estudio', tplEducationText:'Materias, recursos, preguntas y grupos de estudio.', tplSupport:'Centro de soporte', tplSupportText:'Centro de ayuda, equipo y solicitudes organizadas.', tplCreator:'Estudio de creador', tplCreatorText:'Directos, calendario de publicaciones y comunidad de seguidores.', freeLabel:'Gratis',
      ctaEyebrow:'¿Listo para empezar?', ctaTitle:'Tu próximo servidor empieza aquí', ctaText:'Inicia sesión con Discord y configura tu servidor.', connectDiscord:'Conectar Discord', footerText:'Plataforma independiente para comunidades de Discord.', privacy:'Privacidad', backHome:'Volver al inicio', plansEyebrow:'Planes simples y claros', plansTitle:'Elige tu plan', plansLead:'Empieza gratis y mejora cuando necesites más funciones.',
      freeDesc:'Para servidores pequeños y comienzos rápidos.', forever:'para siempre', freeFeature1:'12 plantillas gratuitas para servidores populares', freeFeature2:'Gestiona 2 servidores', freeFeature3:'Crea canales, categorías y roles', freeFeature4:'Bienvenida de hasta 100 caracteres', freeFeature5:'Últimos 50 registros', proDesc:'Para comunidades que necesitan más herramientas y límites.', configurePrice:'El precio se configura al conectar los pagos', proFeature1:'Las 20 plantillas: 12 gratis + 8 PRO', proFeature2:'Gestiona hasta 10 servidores', proFeature3:'Bienvenida de hasta 1.500 caracteres', proFeature4:'Hasta 500 registros', proFeature5:'Acceso prioritario a nuevas funciones', subscribePro:'Suscribirse a PRO', billingSetupNote:'Los pagos requieren Stripe y un precio de suscripción configurado.', pricingFootnote:'Las funciones de pago estarán bloqueadas hasta configurar los pagos. No se cobrará nada antes de activar Stripe.',
      privacyEyebrow:'Información de la plataforma', privacyTitle:'Privacidad y datos', privacyP1:'SARY CLOUD usa el acceso de Discord para mostrar los servidores que el usuario puede administrar. Nunca pedimos la contraseña de Discord.', privacyP2:'Los datos básicos, la configuración y los registros se guardan en la base de datos. Las sesiones se guardan en el servidor y las cookies son seguras con HTTPS.', privacyP3:'No compartas tokens del bot, claves de Stripe ni secretos de sesión. El propietario debe gestionar el acceso y la eliminación de datos según las normas aplicables.', privacyP4:'Esta es una política inicial y debe revisarse legalmente antes del lanzamiento comercial.',
      logout:'Cerrar sesión', workspace:'Espacio de trabajo', overview:'Resumen', templates:'Plantillas', welcome:'Bienvenida', activity:'Registro', plans:'Planes y pagos', upgradeHint:'Mejora tu plan para más funciones', seePlans:'Ver planes →', dashboardEyebrow:'Espacio de gestión de servidores', dashboardTitle:'Panel de control', dashboardLead:'Administra servidores, plantillas y ajustes desde un solo lugar.', checkingBot:'Comprobando conexión del bot', managedServers:'Servidores disponibles', managedServersSub:'Servidores que puedes administrar', currentPlan:'Plan actual', botConnection:'Conexión del bot', botConnectionSub:'Estado del servicio SARY', chooseServer:'Elige un servidor', chooseServerText:'Selecciona un servidor para administrar plantillas y ajustes.', refresh:'Actualizar', loadingServers:'Cargando servidores...', selectedServerText:'Servidor seleccionado', selected:'Seleccionado', applyTemplate:'Aplicar plantilla', configureWelcome:'Configurar bienvenida', viewActivity:'Ver actividad', addBot:'Añadir bot',
      availableTemplates:'Plantillas disponibles', realTemplateDescription:'Estas plantillas crean canales, categorías y roles reales en Discord.', selectServerFirst:'Primero elige un servidor', loadingTemplates:'Cargando plantillas...', welcomeExample:'¡Te damos la bienvenida {user} a {server}!', welcomeSettings:'Ajustes de bienvenida', welcomeSettingsText:'El bot envía un mensaje automático cuando entra un miembro nuevo.', enableWelcome:'Activar bienvenida', enableWelcomeSub:'Enviar un mensaje al entrar un miembro', targetChannel:'Canal de bienvenida', selectChannel:'Elige un canal de texto', welcomeMessage:'Texto del mensaje', welcomePlaceholder:'Usa {user} para mencionar al nuevo miembro.', saveSettings:'Guardar ajustes', welcomeIntentNote:'La bienvenida requiere activar Server Members Intent en Discord Developer Portal.', activityLog:'Registro de actividad', activityLogText:'Cambios recientes del panel en el servidor seleccionado.', activityAction:'Acción', activityDetails:'Detalles', activityDate:'Fecha', selectServerLog:'Elige un servidor para ver el registro.', freePlan:'Gratis', proPlan:'PRO', botOnline:'Bot conectado', botOffline:'Bot desconectado', noServers:'No se encontraron servidores que puedas administrar.', noBot:'Bot no añadido', botAdded:'Bot añadido', selectThis:'Elegir servidor', selectedNow:'Seleccionado', locked:'Disponible en PRO', apply:'Aplicar plantilla', categoryCount:'categorías', channelCount:'canales', roleCount:'roles',
      applyConfirm:'Esta plantilla solo añade categorías, canales y roles que faltan. No elimina elementos existentes. ¿Continuar?', applying:'Aplicando plantilla...', applied:'Plantilla aplicada correctamente.', applyFailed:'No se pudo aplicar la plantilla.', needBot:'Añade primero el bot a este servidor.', needServer:'Primero elige un servidor.', saveOk:'Ajustes guardados.', saveFailed:'No se pudieron guardar los ajustes.', loadFailed:'No se pudieron cargar los datos. Actualiza o inicia sesión otra vez.', loginRequired:'Inicia sesión con Discord primero.', logoutFailed:'No se pudo cerrar sesión.', checkoutFailed:'No se pudo abrir el pago.', checkoutUnavailable:'Los pagos no están configurados. El propietario debe conectar Stripe.', noLogs:'Aún no hay actividad registrada.', noChannels:'No hay canales de texto disponibles.',
      templateCommunityDesc:'Un servidor social con bienvenida, reglas, comunidad y ayuda.', templateGamingDesc:'Comunidad gaming con salas, búsqueda de equipo, clips y torneos.', templateEducationDesc:'Espacio de estudio con materias, recursos, tareas y salas.', templateSupportDesc:'Centro de ayuda con preguntas frecuentes, equipo privado y seguimiento.', templateCreatorDesc:'Estudio para creadores con directos, calendario y comunidad.', action_template_applied:'Plantilla aplicada', action_welcome_updated:'Bienvenida actualizada', language:'Idioma', templateWarning:'Solo se crean elementos nuevos. Revisa los permisos después de aplicar.', serverLimit:'Límite de servidores de tu plan', plansLimit:'Límite permitido', upgrade:'Mejorar a PRO'
    }
  };


  Object.assign(translations.ar, {
    configurePrice:'يحدد سعر الاشتراك في Stripe بالدينار الأردني JOD', freePrice:'0.000 د.أ', proPriceNote:'اشتراك شهري بالدينار الأردني JOD', freeFeature1:'12 قالباً مجانياً', proFeature1:'جميع القوالب العشرين: 12 مجانية و8 PRO',
    ownerBadge:'مالك السيرفر', adminBadge:'Administrator', ownerOrAdmin:'تظهر السيرفرات التي تملكها أو لديك فيها صلاحية Administrator فقط.',
    searchTemplates:'ابحث عن قالب...', filterAll:'الكل', filterFree:'مجاني', filterPro:'PRO', preview:'التفاصيل', templateDetails:'تفاصيل القالب', includedFeatures:'المميزات المتضمنة', includedRoles:'الرتب المقترحة', channelStructure:'هيكل القنوات', privateArea:'قسم خاص بالإدارة', readOnly:'قراءة فقط', textChannel:'نصي', voiceChannel:'صوتي', useTemplate:'استخدم هذا القالب', close:'إغلاق', noTemplateResults:'لا توجد قوالب مطابقة للبحث.', templateCountLabel:'قالب متاح', baseCurrency:'العملة الأساسية: الدينار الأردني (JOD)', tplTravel:'السفر والاستكشاف', tplTravelText:'وجهات وتجارب وتخطيط رحلات ورفقاء سفر.', tplSports:'الرياضة واللياقة', tplSportsText:'فرق ومباريات وتحديات وفعاليات رياضية.', tplLanguage:'تبادل اللغات', tplLanguageText:'ممارسة لغات ومحادثات ومصادر تعليمية.', tplReading:'نادي القراءة والكتب', tplReadingText:'كتب ومراجعات وتحديات قراءة ونقاشات.', tplEvents:'إدارة الفعاليات والمؤتمرات', tplEventsText:'التسجيل والمتحدثون والجداول وفريق التنظيم.', tplSaas:'مجتمع منتج تقني / SaaS', tplSaasText:'تحديثات المنتج ودعم العملاء وملاحظاتهم.', tplRealEstate:'العقارات وإدارة الممتلكات', tplRealEstateText:'العروض والاستفسارات والزيارات والعملاء.', tplPodcast:'البودكاست والإنتاج الإعلامي', tplPodcastText:'الحلقات والضيوف والمونتاج والنشر.', tplTechnology:'التقنية والبرمجة', tplTechnologyText:'لغات برمجة ومشاريع ومراجعة أكواد وتعاون.', tplAnime:'الأنمي والترفيه', tplAnimeText:'أنمي ومانغا وتوصيات وفعاليات ومشاهدة جماعية.', tplRoleplay:'الحياة الواقعية وRoleplay', tplRoleplayText:'تقديم شخصيات ووظائف وجهات وفعاليات.', tplEsports:'الرياضات الإلكترونية', tplEsportsText:'فرق وبطولات وتسجيل لاعبين ونتائج.', tplMarketplace:'السوق والخدمات', tplMarketplaceText:'عرض منتجات وخدمات وطلبات وتقييمات.', tplBusiness:'الشركات والفرق', tplBusinessText:'أقسام عمل ومشاريع ومهام واجتماعات.', tplMusic:'الموسيقى والجلسات الصوتية', tplMusicText:'جلسات صوتية ومشاركة موسيقى وفعاليات.', jodMonthly:'بالدينار الأردني / شهرياً', jodForever:'د.أ · مدى الحياة', welcomePreview:'معاينة الرسالة', characters:'حرف', previewMember:'عضو جديد', previewServer:'سيرفرك', ownerPermissionHint:'مالك السيرفر أو صاحب صلاحية Administrator', access:'صلاحية الوصول'
  });
  Object.assign(translations.en, {
    configurePrice:'Subscription price configured in Stripe in JOD', freePrice:'JOD 0.000', proPriceNote:'Monthly subscription billed in JOD', freeFeature1:'12 free templates', proFeature1:'All 20 templates: 12 Free + 8 PRO',
    ownerBadge:'Server owner', adminBadge:'Administrator', ownerOrAdmin:'Only servers you own or where you have the Administrator permission are shown.',
    searchTemplates:'Search templates...', filterAll:'All', filterFree:'Free', filterPro:'PRO', preview:'Details', templateDetails:'Template details', includedFeatures:'Included features', includedRoles:'Suggested roles', channelStructure:'Channel structure', privateArea:'Private staff area', readOnly:'Read only', textChannel:'Text', voiceChannel:'Voice', useTemplate:'Use this template', close:'Close', noTemplateResults:'No templates match your search.', templateCountLabel:'templates available', baseCurrency:'Base currency: Jordanian Dinar (JOD)', tplTravel:'Travel & Exploration', tplTravelText:'Destinations, travel stories, planning and companions.', tplSports:'Sports & Fitness', tplSportsText:'Teams, matches, fitness challenges and events.', tplLanguage:'Language Exchange', tplLanguageText:'Language practice, conversations and learning resources.', tplReading:'Reading & Book Club', tplReadingText:'Books, reviews, reading challenges and discussions.', tplEvents:'Events & Conferences', tplEventsText:'Registration, speakers, schedules and organizers.', tplSaas:'SaaS Product Community', tplSaasText:'Product updates, customer support and feedback.', tplRealEstate:'Real Estate & Property', tplRealEstateText:'Listings, inquiries, viewings and clients.', tplPodcast:'Podcast & Media Production', tplPodcastText:'Episodes, guests, editing and publishing.', tplTechnology:'Tech & Development', tplTechnologyText:'Programming languages, projects, reviews and collaboration.', tplAnime:'Anime & Entertainment', tplAnimeText:'Anime, manga, recommendations and watch parties.', tplRoleplay:'Roleplay & Life', tplRoleplayText:'Character applications, jobs, factions and events.', tplEsports:'Esports & Tournaments', tplEsportsText:'Teams, tournaments, player signups and results.', tplMarketplace:'Marketplace & Services', tplMarketplaceText:'Product and service listings, requests and reviews.', tplBusiness:'Business & Team', tplBusinessText:'Departments, projects, tasks and meetings.', tplMusic:'Music & Voice Lounge', tplMusicText:'Voice rooms, music sharing and community events.', jodMonthly:'In Jordanian Dinar / month', jodForever:'JOD · forever', welcomePreview:'Message preview', characters:'characters', previewMember:'New member', previewServer:'Your server', ownerPermissionHint:'Server owner or Administrator permission', access:'Access'
  });
  Object.assign(translations.es, {
    configurePrice:'Precio de suscripción configurado en Stripe en JOD', freePrice:'0.000 JOD', proPriceNote:'Suscripción mensual en dinares jordanos JOD', freeFeature1:'12 plantillas gratuitas', proFeature1:'Las 20 plantillas: 12 gratis + 8 PRO',
    ownerBadge:'Propietario del servidor', adminBadge:'Administrador', ownerOrAdmin:'Solo se muestran servidores que posees o donde tienes el permiso Administrator.',
    searchTemplates:'Buscar plantillas...', filterAll:'Todas', filterFree:'Gratis', filterPro:'PRO', preview:'Detalles', templateDetails:'Detalles de la plantilla', includedFeatures:'Funciones incluidas', includedRoles:'Roles sugeridos', channelStructure:'Estructura de canales', privateArea:'Área privada del equipo', readOnly:'Solo lectura', textChannel:'Texto', voiceChannel:'Voz', useTemplate:'Usar esta plantilla', close:'Cerrar', noTemplateResults:'No hay plantillas que coincidan.', templateCountLabel:'plantillas disponibles', baseCurrency:'Moneda base: Dinar jordano (JOD)', tplTravel:'Viajes y Exploración', tplTravelText:'Destinos, experiencias, planificación y compañeros.', tplSports:'Deportes y Fitness', tplSportsText:'Equipos, partidos, retos y eventos deportivos.', tplLanguage:'Intercambio de Idiomas', tplLanguageText:'Práctica de idiomas, conversaciones y recursos.', tplReading:'Club de Lectura', tplReadingText:'Libros, reseñas, retos de lectura y debates.', tplEvents:'Eventos y Conferencias', tplEventsText:'Registro, ponentes, agenda y organización.', tplSaas:'Comunidad de Producto SaaS', tplSaasText:'Novedades, soporte al cliente y opiniones.', tplRealEstate:'Inmobiliaria y Propiedades', tplRealEstateText:'Anuncios, consultas, visitas y clientes.', tplPodcast:'Podcast y Producción de Medios', tplPodcastText:'Episodios, invitados, edición y publicación.', tplTechnology:'Tecnología y Desarrollo', tplTechnologyText:'Programación, proyectos, revisiones y colaboración.', tplAnime:'Anime y Entretenimiento', tplAnimeText:'Anime, manga, recomendaciones y sesiones grupales.', tplRoleplay:'Roleplay y Vida', tplRoleplayText:'Personajes, empleos, facciones y eventos.', tplEsports:'Esports y Torneos', tplEsportsText:'Equipos, torneos, inscripciones y resultados.', tplMarketplace:'Mercado y Servicios', tplMarketplaceText:'Productos, servicios, solicitudes y reseñas.', tplBusiness:'Empresa y Equipo', tplBusinessText:'Departamentos, proyectos, tareas y reuniones.', tplMusic:'Música y Salas de Voz', tplMusicText:'Salas de voz, música y eventos comunitarios.', jodMonthly:'En dinares jordanos / mes', jodForever:'JOD · para siempre', welcomePreview:'Vista previa del mensaje', characters:'caracteres', previewMember:'Nuevo miembro', previewServer:'Tu servidor', ownerPermissionHint:'Propietario del servidor o permiso Administrator', access:'Acceso'
  });

  const supported = ['ar', 'en', 'es'];
  const storageKey = 'sary-cloud-language';
  let language = supported.includes(localStorage.getItem(storageKey)) ? localStorage.getItem(storageKey) : 'ar';
  let csrfToken = '';
  let selectedGuildId = '';
  let me = null;
  let templatesCache = [];
  let guildsCache = [];
  let toastTimer = null;
  let templateFilter = 'all';
  let templateSearch = '';
  let publicTemplatesCache = [];

  const t = key => translations[language][key] ?? translations.en[key] ?? key;
  const qs = selector => document.querySelector(selector);
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function applyLanguage(next) {
    language = supported.includes(next) ? next : 'ar';
    localStorage.setItem(storageKey, language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-language]').forEach(select => { select.value = language; });
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const value = t(node.dataset.i18n);
      if (value.includes('<br>') || value.includes('<span>')) node.innerHTML = value;
      else node.textContent = value;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(node => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });
    if (document.body.dataset.page === 'dashboard') {
      renderGuilds();
      renderTemplates();
    }
  }

  function showToast(message, isError = false) {
    const node = qs('#toast');
    if (!node) return;
    node.textContent = message;
    node.classList.toggle('error', isError);
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 4200);
  }

  async function request(url, options = {}) {
    const headers = { ...(options.headers || {}) };
    if (options.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
    if (csrfToken && ['POST','PUT','PATCH','DELETE'].includes((options.method || 'GET').toUpperCase())) headers['x-csrf-token'] = csrfToken;
    const response = await fetch(url, { credentials: 'same-origin', ...options, headers });
    const type = response.headers.get('content-type') || '';
    const data = type.includes('application/json') ? await response.json() : await response.text();
    if (response.status === 401) { location.href = '/auth/discord'; throw new Error(t('loginRequired')); }
    if (!response.ok) throw new Error(data?.error || data || t('loadFailed'));
    return data;
  }

  async function loadCsrf() {
    const data = await request('/api/csrf');
    csrfToken = data.token;
  }

  function setBotStatus(online) {
    const node = qs('#botStatus');
    if (!node) return;
    node.classList.toggle('online', Boolean(online));
    node.classList.toggle('offline', !online);
    node.querySelector('span').textContent = online ? t('botOnline') : t('botOffline');
    const state = qs('#botState');
    if (state) state.textContent = online ? t('botOnline') : t('botOffline');
  }

  function guildIcon(guild) {
    return guild.icon ? `https://cdn.discordapp.com/icons/${guild.id}/${guild.icon}.png?size=128` : '';
  }

  function renderGuilds() {
    const grid = qs('#serverGrid');
    if (!grid) return;
    if (!guildsCache.length) { grid.innerHTML = `<div class="empty-state">${escapeHtml(t('noServers'))}</div>`; return; }
    grid.innerHTML = guildsCache.map(guild => {
      const icon = guildIcon(guild);
      const img = icon ? `<img src="${icon}" alt="">` : `<span>${escapeHtml(guild.name.slice(0,1).toUpperCase())}</span>`;
      const access = guild.owner ? t('ownerBadge') : t('adminBadge');
      return `<button class="server-card ${selectedGuildId === guild.id ? 'chosen' : ''}" data-guild-id="${guild.id}"><span class="server-avatar">${img}</span><span class="server-details"><strong>${escapeHtml(guild.name)}</strong><small>${guild.botAdded ? escapeHtml(t('botAdded')) : escapeHtml(t('noBot'))}</small><span class="server-badges"><i class="access-pill ${guild.owner ? 'owner' : 'admin'}">${escapeHtml(access)}</i></span></span><span class="server-select-mark">${selectedGuildId === guild.id ? '✓' : '→'}</span></button>`;
    }).join('');
    grid.querySelectorAll('[data-guild-id]').forEach(button => button.addEventListener('click', () => selectGuild(button.dataset.guildId)));
  }

  function renderTemplates() {
    const grid = qs('#templateGrid');
    if (!grid || !templatesCache.length) return;
    const filtered = templatesCache.filter(item => {
      const matchesPlan = templateFilter === 'all' || item.plan === templateFilter;
      const term = templateSearch.trim().toLocaleLowerCase();
      const matchesSearch = !term || `${item.name} ${item.description} ${(item.features || []).join(' ')}`.toLocaleLowerCase().includes(term);
      return matchesPlan && matchesSearch;
    });
    updateFilterButtons();
    if (!filtered.length) { grid.innerHTML = `<div class="empty-state">${escapeHtml(t('noTemplateResults'))}</div>`; return; }
    grid.innerHTML = filtered.map(item => {
      const meta = `${item.categoryCount} ${t('categoryCount')} · ${item.channelCount} ${t('channelCount')} · ${item.roleCount} ${t('roleCount')}`;
      return `<article class="template-card reveal-card"><div class="template-card-top"><span class="template-icon">${escapeHtml(item.icon)}</span><span class="plan-pill ${item.plan === 'pro' ? 'pro-pill' : 'free-pill'}">${item.plan === 'pro' ? 'PRO' : escapeHtml(t('freeLabel'))}</span></div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.description)}</p><div class="template-meta">${escapeHtml(meta)}</div><div class="template-card-actions"><button class="button button-ghost button-small" data-template-preview="${escapeHtml(item.id)}">${escapeHtml(t('preview'))}</button><button class="button ${item.locked ? 'button-ghost' : 'button-primary'} button-small" data-template-id="${escapeHtml(item.id)}" ${item.locked || !selectedGuildId ? 'disabled' : ''}>${escapeHtml(item.locked ? t('locked') : t('apply'))}</button></div></article>`;
    }).join('');
    grid.querySelectorAll('[data-template-id]').forEach(button => button.addEventListener('click', () => applyTemplate(button.dataset.templateId)));
    grid.querySelectorAll('[data-template-preview]').forEach(button => button.addEventListener('click', () => openTemplateDetails(templatesCache.find(item => item.id === button.dataset.templatePreview))));
    updateFilterButtons();
  }

  function updateFilterButtons() {
    document.querySelectorAll('[data-template-filter]').forEach(button => {
      const active = button.dataset.templateFilter === templateFilter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function openTemplateDetails(item) {
    if (!item) return;
    const dialog = qs('#templateDialog');
    const content = qs('#templateDialogContent');
    if (!dialog || !content) return;
    const features = (item.features || []).map(text => `<li>${escapeHtml(text)}</li>`).join('');
    const roles = (item.roles || []).map(text => `<span class="role-chip">${escapeHtml(text)}</span>`).join('');
    const categories = (item.categories || []).map(category => `<section class="detail-category"><div class="detail-category-head"><strong>${escapeHtml(category.name)}</strong>${category.private ? `<span class="private-tag">${escapeHtml(t('privateArea'))}</span>` : ''}</div><div class="detail-channels">${category.channels.map(channel => `<span class="channel-chip">${escapeHtml(channel.name)} <small>${escapeHtml(channel.type === 'voice' ? t('voiceChannel') : t('textChannel'))}${channel.readOnly ? ` · ${escapeHtml(t('readOnly'))}` : ''}</small></span>`).join('')}</div></section>`).join('');
    content.innerHTML = `<div class="dialog-title-row"><div><span class="template-icon">${escapeHtml(item.icon)}</span><span class="plan-pill ${item.plan === 'pro' ? 'pro-pill' : 'free-pill'}">${item.plan === 'pro' ? 'PRO' : escapeHtml(t('freeLabel'))}</span><h2>${escapeHtml(item.name)}</h2><p>${escapeHtml(item.description)}</p></div><button class="dialog-x" type="button" data-dialog-close aria-label="${escapeHtml(t('close'))}">×</button></div><div class="detail-columns"><div><h3>${escapeHtml(t('includedFeatures'))}</h3><ul class="detail-feature-list">${features}</ul><h3>${escapeHtml(t('includedRoles'))}</h3><div class="role-chips">${roles}</div></div><div><h3>${escapeHtml(t('channelStructure'))}</h3>${categories}</div></div><div class="dialog-footer"><span class="template-meta">${item.categoryCount} ${escapeHtml(t('categoryCount'))} · ${item.channelCount} ${escapeHtml(t('channelCount'))} · ${item.roleCount} ${escapeHtml(t('roleCount'))}</span><a class="button button-primary" href="/auth/discord">${escapeHtml(t('useTemplate'))}</a></div>`;
    dialog.querySelectorAll('[data-dialog-close]').forEach(btn => btn.addEventListener('click', () => dialog.close()));
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  }

  function renderPublicTemplates() {
    const grid = qs('#publicTemplateGrid');
    if (!grid || !publicTemplatesCache.length) return;
    const term = (qs('#templateSearch')?.value || '').trim().toLocaleLowerCase();
    const filtered = publicTemplatesCache.filter(item => {
      const planOk = templateFilter === 'all' || item.plan === templateFilter;
      const text = `${item.name} ${item.description}`.toLocaleLowerCase();
      return planOk && (!term || text.includes(term));
    });
    grid.innerHTML = filtered.map(item => `<article class="template-preview-card reveal-card"><span>${escapeHtml(item.icon)}</span><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.description)}</p><div class="template-meta">${item.categoryCount} ${escapeHtml(t('categoryCount'))} · ${item.channelCount} ${escapeHtml(t('channelCount'))} · ${item.roleCount} ${escapeHtml(t('roleCount'))}</div><small class="plan-pill ${item.plan === 'pro' ? 'pro-pill' : 'free-pill'}">${item.plan === 'pro' ? 'PRO' : escapeHtml(t('freeLabel'))}</small><button class="button button-ghost button-small full-width" data-public-preview="${escapeHtml(item.id)}">${escapeHtml(t('preview'))}</button></article>`).join('');
    if (!filtered.length) grid.innerHTML = `<div class="empty-state">${escapeHtml(t('noTemplateResults'))}</div>`;
    grid.querySelectorAll('[data-public-preview]').forEach(button => button.addEventListener('click', () => openTemplateDetails(publicTemplatesCache.find(item => item.id === button.dataset.publicPreview))));
    observeReveal(grid);
    updateFilterButtons();
  }

  async function loadPublicTemplates() {
    const grid = qs('#publicTemplateGrid');
    if (!grid) return;
    try {
      publicTemplatesCache = await request(`/api/public/templates?lang=${language}`);
      renderPublicTemplates();
    } catch (error) { /* Static fallback cards remain visible when opened without the backend. */ }
  }

  function observeReveal(scope = document) {
    const cards = scope.querySelectorAll('.reveal-card:not(.is-visible)');
    if (!('IntersectionObserver' in window)) { cards.forEach(card => card.classList.add('is-visible')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    cards.forEach(card => observer.observe(card));
  }

  function updateWelcomePreview() {
    const text = qs('#welcomeMessage');
    const preview = qs('#welcomePreviewText');
    const counter = qs('#welcomeCharCount');
    if (!text || !preview) return;
    const sample = text.value || t('welcomeExample');
    preview.textContent = sample.replaceAll('{user}', t('previewMember')).replaceAll('{username}', 'member_01').replaceAll('{server}', t('previewServer'));
    if (counter) counter.textContent = `${text.value.length} / ${text.maxLength} ${t('characters')}`;
  }

  async function loadDashboard() {
    try {
      await loadCsrf();
      const [profile, guildData, templatesData, health] = await Promise.all([
        request('/api/me'), request('/api/guilds'), request(`/api/templates?lang=${language}`), request('/health')
      ]);
      me = profile;
      guildsCache = guildData.guilds || [];
      templatesCache = templatesData || [];
      const accessHint = qs('#accessHint'); if (accessHint) accessHint.textContent = t('ownerOrAdmin');
      if (qs('#userName')) qs('#userName').textContent = profile.user.username;
      if (qs('#userChip')) { qs('#userChip').querySelector('.user-avatar')?.remove(); if (profile.user.avatar) qs('#userChip').insertAdjacentHTML('afterbegin', `<img class="user-avatar" src="https://cdn.discordapp.com/avatars/${profile.user.id}/${profile.user.avatar}.png?size=64" alt="">`); }
      qs('#planName').textContent = profile.plan.toUpperCase();
      qs('#sidebarPlanName').textContent = profile.plan.toUpperCase();
      qs('#planLimit').textContent = `${t('plansLimit')}: ${profile.planDetails.guildLimit}`;
      qs('#serverCount').textContent = guildsCache.length;
      setBotStatus(health.botConnected);
      selectedGuildId = guildsCache[0]?.id || '';
      renderGuilds(); renderTemplates();
      if (selectedGuildId) await selectGuild(selectedGuildId);
      else setSelectedServer(null);
      const checkout = new URLSearchParams(location.search).get('payment');
      if (checkout === 'success') showToast(language === 'ar' ? 'تم استلام عملية الدفع. قد يستغرق تفعيل الخطة لحظات.' : language === 'es' ? 'Pago recibido. La activación puede tardar unos momentos.' : 'Payment received. Plan activation may take a few moments.');
    } catch (error) {
      showToast(error.message || t('loadFailed'), true);
      if (error.message === t('loginRequired')) location.href = '/auth/discord';
    }
  }

  function setSelectedServer(guild) {
    const card = qs('#selectedServerCard');
    if (!card) return;
    if (!guild) { card.hidden = true; return; }
    card.hidden = false;
    qs('#selectedServerName').textContent = guild.name;
    const invite = qs('#inviteBotBtn');
    invite.href = `/api/bot-invite/${guild.id}`;
    invite.onclick = async event => {
      event.preventDefault();
      try { const data = await request(invite.href); window.open(data.url, '_blank', 'noopener'); }
      catch (error) { showToast(error.message, true); }
    };
  }

  async function selectGuild(guildId) {
    const guild = guildsCache.find(item => item.id === guildId);
    if (!guild) return;
    selectedGuildId = guildId;
    renderGuilds(); renderTemplates(); setSelectedServer(guild);
    if (!guild.botAdded) {
      const welcomeSelect = qs('#welcomeChannel');
      if (welcomeSelect) welcomeSelect.innerHTML = `<option value="">${escapeHtml(t('needBot'))}</option>`;
      return;
    }
    await Promise.all([loadChannels(guildId), loadWelcome(guildId), loadLogs(guildId)]);
  }

  async function loadChannels(guildId) {
    const select = qs('#welcomeChannel');
    if (!select) return;
    try {
      const channels = await request(`/api/guilds/${guildId}/channels`);
      select.innerHTML = `<option value="">${escapeHtml(t('selectChannel'))}</option>` + channels.map(channel => `<option value="${channel.id}"># ${escapeHtml(channel.name)}</option>`).join('');
      if (!channels.length) select.innerHTML = `<option value="">${escapeHtml(t('noChannels'))}</option>`;
    } catch (error) { select.innerHTML = `<option value="">${escapeHtml(error.message)}</option>`; }
  }

  async function loadWelcome(guildId) {
    try {
      const settings = await request(`/api/guilds/${guildId}/settings`);
      qs('#welcomeEnabled').checked = Boolean(settings.welcome_enabled);
      qs('#welcomeMessage').value = settings.welcome_message || '';
      if (settings.welcome_channel_id) qs('#welcomeChannel').value = settings.welcome_channel_id;
    } catch (error) { showToast(error.message, true); }
  }

  async function loadLogs(guildId) {
    const body = qs('#logRows');
    if (!body) return;
    try {
      const rows = await request(`/api/guilds/${guildId}/logs`);
      if (!rows.length) { body.innerHTML = `<tr><td colspan="3" class="empty-cell">${escapeHtml(t('noLogs'))}</td></tr>`; return; }
      body.innerHTML = rows.map(row => {
        const details = escapeHtml(JSON.stringify(row.details || {}));
        const date = new Date(row.created_at).toLocaleString(language);
        return `<tr><td>${escapeHtml(t(`action_${row.action}`) === `action_${row.action}` ? row.action : t(`action_${row.action}`))}</td><td><code>${details}</code></td><td>${escapeHtml(date)}</td></tr>`;
      }).join('');
    } catch (error) { body.innerHTML = `<tr><td colspan="3" class="empty-cell">${escapeHtml(error.message)}</td></tr>`; }
  }

  async function applyTemplate(templateId) {
    if (!selectedGuildId) return showToast(t('needServer'), true);
    const guild = guildsCache.find(item => item.id === selectedGuildId);
    if (!guild?.botAdded) return showToast(t('needBot'), true);
    if (!window.confirm(t('applyConfirm'))) return;
    const button = qs(`[data-template-id="${CSS.escape(templateId)}"]`);
    if (button) { button.disabled = true; button.textContent = t('applying'); }
    try {
      const result = await request(`/api/templates/${templateId}/apply`, { method: 'POST', body: JSON.stringify({ guildId: selectedGuildId, lang: language }) });
      const r = result.result;
      showToast(`${t('applied')} +${r.categoriesCreated} / +${r.channelsCreated} / +${r.rolesCreated}`);
      await loadLogs(selectedGuildId);
    } catch (error) { showToast(error.message || t('applyFailed'), true); }
    finally { renderTemplates(); }
  }

  async function saveWelcome(event) {
    event.preventDefault();
    if (!selectedGuildId) return showToast(t('needServer'), true);
    try {
      await request(`/api/guilds/${selectedGuildId}/settings/welcome`, {
        method: 'PUT', body: JSON.stringify({ enabled: qs('#welcomeEnabled').checked, channelId: qs('#welcomeChannel').value, message: qs('#welcomeMessage').value, locale: language })
      });
      showToast(t('saveOk')); await loadLogs(selectedGuildId);
    } catch (error) { showToast(error.message || t('saveFailed'), true); }
  }

  function switchTab(tab) {
    document.querySelectorAll('.side-link[data-tab]').forEach(link => link.classList.toggle('active', link.dataset.tab === tab));
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.toggle('active', panel.id === `tab-${tab}`));
  }

  async function logout() {
    try { await request('/auth/logout', { method: 'POST', body: '{}' }); location.href = '/'; }
    catch (error) { showToast(error.message || t('logoutFailed'), true); }
  }

  async function checkout() {
    try { const result = await request('/api/billing/checkout', { method: 'POST', body: '{}' }); location.href = result.url; }
    catch (error) { showToast(error.message || t('checkoutFailed'), true); }
  }

  document.querySelectorAll('[data-language]').forEach(select => select.addEventListener('change', async () => {
    applyLanguage(select.value);
    if (['home','templates'].includes(document.body.dataset.page)) loadPublicTemplates();
    updateWelcomePreview();
    if (document.body.dataset.page === 'dashboard' && me) {
      try {
        templatesCache = await request(`/api/templates?lang=${language}`);
        renderTemplates();
        if (selectedGuildId) await loadLogs(selectedGuildId);
      } catch (error) { showToast(error.message, true); }
    }
  }));
  applyLanguage(language);

  if (document.body.dataset.page === 'dashboard') {
    document.querySelectorAll('.side-link[data-tab]').forEach(link => link.addEventListener('click', () => switchTab(link.dataset.tab)));
    document.querySelectorAll('[data-open-tab]').forEach(button => button.addEventListener('click', () => switchTab(button.dataset.openTab)));
    qs('#refreshGuilds')?.addEventListener('click', loadDashboard);
    qs('#refreshLogs')?.addEventListener('click', () => selectedGuildId && loadLogs(selectedGuildId));
    qs('#welcomeForm')?.addEventListener('submit', saveWelcome);
    qs('#welcomeMessage')?.addEventListener('input', updateWelcomePreview);
    qs('#templateSearch')?.addEventListener('input', event => { templateSearch = event.target.value; renderTemplates(); });
    document.querySelectorAll('[data-template-filter]').forEach(button => button.addEventListener('click', () => { templateFilter = button.dataset.templateFilter; renderTemplates(); }));
    qs('#logoutBtn')?.addEventListener('click', logout);
    loadDashboard();
  }
  if (document.body.dataset.page === 'pricing') qs('#checkoutBtn')?.addEventListener('click', checkout);
  if (document.body.dataset.page === 'templates') {
    qs('#templateSearch')?.addEventListener('input', event => { templateSearch = event.target.value; renderPublicTemplates(); });
    document.querySelectorAll('[data-template-filter]').forEach(button => button.addEventListener('click', () => { templateFilter = button.dataset.templateFilter; renderPublicTemplates(); }));
  }
  if (['home','templates'].includes(document.body.dataset.page)) loadPublicTemplates();
  document.querySelectorAll('[data-dialog-close]').forEach(button => button.addEventListener('click', () => button.closest('dialog')?.close()));
  observeReveal();
  updateWelcomePreview();
})();
