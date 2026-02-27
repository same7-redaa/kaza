import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            site_name: "Kaza Meza",
            car_rental: "Car Rental",
            limousine: "Limousine",
            tours: "Tours",
            discover_more: "Discover More",
            home: "Home",
            book_now: "Book Now",
            read_more: "Read More",
            next: "Next",
            prev: "Previous",
            confirm: "Confirm Booking",
            back_home: "Back to Home",

            client_details: "Client Details",
            full_name: "Full Name",
            phone_number: "Phone Number",
            email_address: "Email Address",

            // Home
            home_subtitle: "New era of travel luxury",
            home_title: "Experience Unforgettable",
            home_title_highlight: "Journeys",
            home_desc: "Let us take you on a journey that exceeds expectations, where luxury meets professionalism to create unforgettable memories in every destination.",
            details: "Detailed",
            full: "Services",
            details_desc: "Discover what distinguishes our services in precision performance and incomparable luxury in every trip you decide to join us.",
            car_title: "Luxury Car Rental",
            car_desc: "Discover exceptional comfort with our fleet of luxury cars, updated constantly with the best global brands to ensure a comfortable and professional journey. Available with or without a driver.",
            limo_title: "Limousine & Airport Transfers",
            limo_desc: "Forget the hassle of waiting and book our premium reception services. Professional drivers for all occasions to ensure you arrive on time with maximum luxury and safety.",
            tour_title: "Premium Tour Packages",
            tour_desc: "We offer carefully crafted tour programs to discover the finest destinations in Egypt and abroad. Luxurious stays and exceptional experiences await.",

            // Car Rental
            car_subtitle: "Book your favorite car with simple steps",
            choose_car: "Choose a Car",
            rental_details: "Rental Details",
            pickup_date: "Pickup Date & Time",
            dropoff_date: "Dropoff Date & Time",
            add_driver: "Add Private Driver",
            add_driver_desc: "Enjoy your ride with a professional driver",
            terms: "Terms & Conditions",
            terms_desc: "Please read and agree to the following terms:",
            term_1: "A refundable deposit of 3000 EGP is required.",
            term_2: "Fuel policy: Same-to-same level.",
            term_3: "Renter must have a valid driver's license.",
            agree_terms: "I agree to all terms and conditions above.",
            order_success: "Booking Confirmed Successfully!",
            order_desc: "We will contact you shortly to confirm pickup details. Your booking ID is",
            per_day: "/ day",
            total_price: "Total Price",
            egp: "EGP",
            days: "Days",
            driver_fee: "+500 EGP/day for Driver",

            car_1: "Mercedes S-Class",
            car_1_type: "Luxury",
            car_2: "Range Rover",
            car_2_type: "SUV",
            car_3: "BMW 7 Series",
            car_3_type: "Luxury",

            // Limousine
            limo_subtitle: "Safe and comfortable airport transfers",
            trip_details: "Trip Details",
            airport: "Pickup Airport",
            choose_airport: "Select Airport...",
            dropoff_address: "Dropoff Address",
            address_placeholder: "Enter full address...",
            arrival_date: "Arrival Date & Time",
            choose_car_services: "Choose Car & Services",
            meet_assist: "Meet & Assist Service",
            meet_assist_desc: "Fast-track airport procedures with our representative.",
            review_booking: "Review Booking",
            route: "Route",
            route_desc: "From Airport to Destination",
            car_label: "Car",
            yes: "Yes",
            no: "No",
            limo_success_desc: "Our representative will wait for you at the scheduled time. Booking ID:",

            airport_1: "Cairo Airport - T1",
            airport_2: "Cairo Airport - T2",
            airport_3: "Cairo Airport - T3",
            airport_4: "Sphinx Airport",
            airport_5: "Borg El Arab Airport",
            airport_6: "Hurghada Airport",

            limo_car_1: "Sedan Car",
            limo_car_1_desc: "3 Pax | 3 Bags",
            limo_car_2: "SUV Car",
            limo_car_2_desc: "5 Pax | 5 Bags",
            limo_car_3: "Hyundai H1 (Minivan)",
            limo_car_3_desc: "7 Pax | 7+ Bags",
            limo_car_4: "Toyota Hiace (Minibus)",
            limo_car_4_desc: "10 Pax | 10 Bags",

            // Tours
            tour_subtitle: "Choose your program and discover the magic",
            available_tours: "Available Programs",
            duration: "Duration:",
            per_person: "/ person",
            tour_details: "Booking Details",
            tour_desc_summary: "Complete tour program including transfers and a local guide.",
            tour_date: "Tour Date",
            persons_count: "Number of Persons",
            tour_success_desc: "Have a happy trip filled with beautiful memories! Booking ID:",

            tour_1: "Giza Pyramids & Museum",
            tour_1_dur: "Full Day",
            tour_2: "Magical Luxor Tour",
            tour_2_dur: "2 Days",
            tour_3: "Aswan & Nubia Trip",
            tour_3_dur: "3 Days",

            price_summary: "Pricing Summary",
            subtotal: "Subtotal",
            meet_fee: "Meet & Assist Fee",

            // Footer
            footer_tagline: "Crafting exceptional journeys for the modern traveler. Experience the world differently with our integrated services.",
            services: "Our Services",
            for_tourists: "For Tourists",
            travel_guides: "Travel Guides",
            visa_info: "Visa Information",
            faq: "FAQ",
            contact_us: "Contact Us",
            footer_address: "123 Explorer Road, Cairo",
            copyright: "© 2026 Kaza Meza Travel. All rights reserved."
        }
    },
    ar: {
        translation: {
            site_name: "كذة ميزه",
            car_rental: "إيجار السيارات",
            limousine: "الليموزين",
            tours: "الرحلات السياحية",
            discover_more: "اكتشف المزيد",
            home: "الرئيسية",
            book_now: "احجز الآن",
            read_more: "اقرأ المزيد",
            next: "التالي",
            prev: "السابق",
            confirm: "تأكيد الحجز",
            back_home: "العودة للرئيسية",

            client_details: "بيانات العميل",
            full_name: "الاسم بالكامل",
            phone_number: "رقم الهاتف",
            email_address: "البريد الإلكتروني",

            // Home
            home_subtitle: "مرحلة جديدة من الرفاهية في السفر",
            home_title: "استمتع برحلة",
            home_title_highlight: "لامثيل لها",
            home_desc: "دعنا نأخذك في رحلة تتخطى التوقعات، حيث يلتقي الفخامة بالاحترافية لنصنع لك ذكريات لا تُنسى في كل وجهة.",
            details: "التفاصيل",
            full: "الكاملة",
            details_desc: "تعرف على ما يميز خدماتنا من دقة في الأداء ورفاهية لا تقارن في كل رحلة تقرر أن تصحبنا فيها.",
            car_title: "إيجار السيارات الفاخرة",
            car_desc: "اكتشف الراحة الاستثنائية مع أسطولنا المميز من السيارات الفارهة، والذي يتم تحديثه باستمرار بأفضل الماركات العالمية لضمان رحلة مريحة واحترافية لك ولعائلتك أو شركائك في العمل مع خيارات القيادة الذاتية أو السائق الخاص.",
            limo_title: "خدمات الليموزين والمطار",
            limo_desc: "انسَ عناء الانتظار وبادر بالحجز لخدمات الاستقبال الراقية، سائقون محترفون يجيدون التعامل في كافة المناسبات لضمان وصولك في الوقت المحدد وبأقصى درجات الفخامة والأمان.",
            tour_title: "الرحلات السياحية المميزة",
            tour_desc: "نضع لك برامج سياحية متقنة لاكتشاف أرقى الوجهات في مصر وخارجها ببرامج مخصصة، إقامات فاخرة، وتجارب استثنائية من شأنها تغيير نظرتك لمفهوم السفر الاستكشافي.",

            // Car Rental
            car_subtitle: "احجز سيارتك المفضلة بخطوات بسيطة وسريعة",
            choose_car: "اختر السيارة",
            rental_details: "تفاصيل الإيجار",
            pickup_date: "تاريخ ووقت الاستلام",
            dropoff_date: "تاريخ ووقت التسليم",
            add_driver: "إضافة سائق خاص",
            add_driver_desc: "استمتع برحلتك براحة تامة مع سائق محترف",
            terms: "الشروط والأحكام",
            terms_desc: "يرجى قراءة الشروط التالية والموافقة عليها:",
            term_1: "يتم دفع مبلغ تأمين مسترد بقيمة 3000 جنيه عند استلام السيارة.",
            term_2: "سياسة الوقود: يجب إرجاع السيارة بنفس مستوى الوقود الذي كانت عليه عند الاستلام.",
            term_3: "يجب أن يكون المستأجر حاصلاً على رخصة قيادة سارية المفعول.",
            agree_terms: "أوافق على جميع الشروط والأحكام المذكورة أعلاه.",
            order_success: "تم تأكيد طلبك بنجاح!",
            order_desc: "سنتواصل معك قريباً لتأكيد تفاصيل الاستلام. رقم الحجز الخاص بك هو",
            per_day: "/ يوم",
            total_price: "إجمالي السعر",
            egp: "ج.م",
            days: "أيام",
            driver_fee: "+500 ج.م/يوم للسائق",

            car_1: "مرسيدس S-Class",
            car_1_type: "فاخرة",
            car_2: "رينج روفر",
            car_2_type: "دفع رباعي",
            car_3: "بي إم دبليو الفئة 7",
            car_3_type: "فاخرة",

            // Limousine
            limo_subtitle: "استقبال وتوديع من وإلى جميع المطارات براحة وأمان",
            trip_details: "تفاصيل الرحلة",
            airport: "مطار الاستقبال",
            choose_airport: "اختر المطار...",
            dropoff_address: "عنوان التوصيل (يدوي)",
            address_placeholder: "أدخل العنوان بالتفصيل...",
            arrival_date: "تاريخ ووقت الوصول",
            choose_car_services: "اختر السيارة والخدمات",
            meet_assist: "خدمة الاستقبال والتوديع (تخليص إجراءات المطار)",
            meet_assist_desc: "خدمة إضافية تتيح لك إنهاء كافة إجراءات المطار بسرعة وسهولة مع مندوبنا الخاص الذي سيكون في استقبالك.",
            review_booking: "مراجعة الحجز",
            route: "المسار",
            route_desc: "من المطار إلى العنوان المحدد",
            car_label: "السيارة",
            yes: "نعم",
            no: "لا",
            limo_success_desc: "سيكون مندوبنا في انتظارك في الموعد المحدد. رقم الحجز الخاص بك هو:",

            airport_1: "مطار القاهرة - صالة 1",
            airport_2: "مطار القاهرة - صالة 2",
            airport_3: "مطار القاهرة - صالة 3",
            airport_4: "مطار سفنكس",
            airport_5: "مطار برج العرب",
            airport_6: "مطار الغردقة",

            limo_car_1: "سيارة سيدان",
            limo_car_1_desc: "3 أفراد | 3 حقائب",
            limo_car_2: "سيارة SUV",
            limo_car_2_desc: "5 أفراد | 5 حقائب",
            limo_car_3: "هيونداي H1 (ميني فان)",
            limo_car_3_desc: "7 أفراد | 7+ حقائب",
            limo_car_4: "تويوتا هايس (ميني باص)",
            limo_car_4_desc: "10 أفراد | 10 حقائب",

            // Tours
            tour_subtitle: "اختر برنامجك السياحي واكتشف سحر الأماكن",
            available_tours: "البرامج المتاحة",
            duration: "المدة:",
            per_person: "/ للفرد",
            tour_details: "تفاصيل الحجز",
            tour_desc_summary: "برنامج سياحي متكامل يشمل الانتقالات والمرشد السياحي.",
            tour_date: "تاريخ الرحلة",
            persons_count: "عدد الأفراد",
            tour_success_desc: "نتمنى لك رحلة سعيدة ومليئة بالذكريات الجميلة. رقم الحجز الخاص بك هو:",

            tour_1: "أهرامات الجيزة والمتحف المصري",
            tour_1_dur: "يوم كامل",
            tour_2: "جولة الأقصر الساحرة",
            tour_2_dur: "يومين",
            tour_3: "رحلة أسوان والنوبة",
            tour_3_dur: "3 أيام",

            price_summary: "ملخص الحساب",
            subtotal: "المجموع الفرعي",
            meet_fee: "رسوم الاستقبال",

            // Footer
            footer_tagline: "نصمم رحلات استثنائية للمسافر العصري. اختبر العالم بطريقة مختلفة مع خدماتنا المتكاملة.",
            services: "خدماتنا",
            for_tourists: "للسياح",
            travel_guides: "أدلة السفر",
            visa_info: "معلومات التأشيرة",
            faq: "الأسئلة الشائعة",
            contact_us: "اتصل بنا",
            footer_address: "123 طريق المستكشف، القاهرة",
            copyright: "© 2026 كذة ميزه للسياحة. جميع الحقوق محفوظة."
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'en', // Default language as requested
        fallbackLng: 'ar',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
