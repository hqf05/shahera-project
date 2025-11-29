"use client";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Card from "@mui/material/Card";
import Link from "next/link";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import useEmblaCarousel from "embla-carousel-react";
import { useRouter } from "next/navigation";
import '../app/header.css';
import { Button } from "@mui/material";
import { useCart } from "./context/CartContext";
import { href } from "react-router-dom";

export default function Headerr() {
  const [textInput, setTextInput] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [added, setAdded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const router = useRouter();
  useEffect(() => {
    if (!emblaApi) return;
  
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 3000); // ← كل 3 ثواني
  
    return () => clearInterval(interval); // تنظيف عند الخروج
  }, [emblaApi]);
  const products = [
    { id: "1", name: " لانكوم", price: 149500 , href:"/oneperfum.webp" },
    { id: "2", name: " ميسادو", price: 28000 ,  href:"/rowPerfum.webp"},
  ];
  const footerSections = [
    {
      title: "الرئيسية",
      links: [
        { name: "معلومات عنا", href: "/about" },
        { name: "تواصل معنا", href: "/contact" },
        { name: "الشروط والأحكام", href: "/terms" },
        { name: "سياسة الإرجاع", href: "/return-policy" },
        { name: "سياسة الخصوصية", href: "/privacy" },
      ],
    },
    {
      title: "المنتجات",
      links: [
        { name: "المكياج", href: "/makeup" },
        { name: "العناية بالشعر", href: "/hair-care" },
        { name: "العناية بالبشرة", href: "/skin-care" },
        { name: "العطور", href: "/perfumes" },
        { name: "العناية بالرجال", href: "/men-care" },
      ],
    },
    {
      title: "الدعم",
      links: [
        { name: "خدمة العملاء", href: "/customer-service" },
        { name: "الأسئلة الشائعة", href: "/faq" },
        { name: "الشحوط والأحكام", href: "/terms" },
        { name: "عطور منزلية", href: "/home-fragrances" },
        { name: "الاكسسوارات", href: "/accessories" },
      ],
    },
    {
      title: "المتجر",
      links: [
        { name: "عدسات العيون", href: "/contact-lenses" },
        { name: "للأطفال", href: "/kids" },
        { name: "الأدوات", href: "/tools" },
        { name: "منتجات جديدة", href: "/new-products" },
        { name: "عروض خاصة", href: "/special-offers" },
      ],
    },
  ];

  const handleAddClick = (product) => {
    if (!product || !product.id || !product.name || !product.price) {
      console.error("❌ بيانات المنتج غير كاملة:", product);
      return;
    }
  
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    // تحقق إذا كان المنتج مكرر
    const existingItem = existingCart.find(item => item ?.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      existingCart.push({ ...product , quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));

    // توجه إلى السلة
    router.push("/cart");
  };

  // صور الـ Slider - ضع الصور في مجلد public/images
  const sliderImages = [
    {
      id: 1,
      src: "/photo1.webp", // ضع صورتك هنا
      alt: "الشريحة الأولى",
    },
    {
      id: 2,
      src: "/photo2.webp", // ضع صورتك هنا
      alt: "الشريحة الثانية",
    },
    {
      id: 3,
      src: "/photo3.webp", // ضع صورتك هنا
      alt: "الشريحة الثالثة",
    },
    {
      id: 4,
      src: "/photo4.webp", // ضع صورتك هنا
      alt: "الشريحة الرابعة",
    },
  ];

  // Navigation items
  const navItems = [
    { title: "الرئيسية", href: "/" },
    {
      title: "العناية بالبشرة",
      href: "/skincare",
      dropdown: [
        { title: "منتجات التنظيف", href: "/skincare/cleansers" },
        { title: "المرطبات", href: "/skincare/moisturizers" },
        { title: "واقي الشمس", href: "/skincare/sunscreen" },
        { title: "الأمصال", href: "/skincare/serums" },
      ],
    },
    {
      title: "المكياج",
      href: "/makeup",
      dropdown: [
        { title: "كريم الأساس", href: "/makeup/foundation" },
        { title: "أحمر الشفاه", href: "/makeup/lipstick" },
        { title: "ظلال العيون", href: "/makeup/eyeshadow" },
        { title: "الماسكارا", href: "/makeup/mascara" },
      ],
    },
    {
      title: "الشعر",
      href: "/hair",
      dropdown: [
        { title: "شامبو", href: "/hair/shampoo" },
        { title: "بلسم", href: "/hair/conditioner" },
        { title: "زيوت الشعر", href: "/hair/oils" },
        { title: "أدوات التصفيف", href: "/hair/styling" },
      ],
    },
    {
      title: "العطور",
      href: "/perfumes",
      dropdown: [
        { title: "عطور نسائية", href: "/perfumes/women" },
        { title: "عطور رجالية", href: "/perfumes/men" },
        { title: "عطور مشتركة", href: "/perfumes/unisex" },
        { title: "عطور طبيعية", href: "/perfumes/natural" },
      ],
    },
    {
      title: "العناية بالجسم",
      href: "/body-care",
      dropdown: [
        { title: "غسول الجسم", href: "/body-care/body-wash" },
        { title: "مرطب الجسم", href: "/body-care/body-lotion" },
        { title: "مقشر الجسم", href: "/body-care/body-scrub" },
        { title: "كريم اليدين", href: "/body-care/hand-cream" },
      ],
    },
    {
      title: "العناية بالرجال",
      href: "/men-care",
      dropdown: [
        { title: "العناية بالوجه", href: "/men-care/face-care" },
        { title: "العناية بالذقن", href: "/men-care/beard-care" },
        { title: "مزيل العرق", href: "/men-care/deodorant" },
        { title: "كريم الحلاقة", href: "/men-care/shaving" },
      ],
    },
    {
      title: "الأطفال",
      href: "/kids",
      dropdown: [
        { title: "شامبو الأطفال", href: "/kids/shampoo" },
        { title: "كريم الأطفال", href: "/kids/cream" },
        { title: "صابون الأطفال", href: "/kids/soap" },
        { title: "واقي الشمس للأطفال", href: "/kids/sunscreen" },
      ],
    },
    {
      title: "الاكسسوارات",
      href: "/accessories",
      dropdown: [
        { title: "فرش المكياج", href: "/accessories/brushes" },
        { title: "المرايا", href: "/accessories/mirrors" },
        { title: "حقائب التجميل", href: "/accessories/bags" },
        { title: "أدوات العناية", href: "/accessories/tools" },
      ],
    },
    {
      title: "عطور هدايا",
      href: "/gifts",
      dropdown: [
        { title: "هدايا للنساء", href: "/gifts/women" },
        { title: "هدايا للرجال", href: "/gifts/men" },
        { title: "هدايا للأطفال", href: "/gifts/kids" },
        { title: "مجموعات هدايا", href: "/gifts/sets" },
      ],
    },
  ];
  const handleMouseEnter = (index) => {
    setActiveDropdown(index);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const IconWithBadge = ({ icon: Icon, count, onClick }) => (
    <div className="relative cursor-pointer" onClick={onClick}>
      <Icon className="text-white hover:text-gray-200 transition-colors" />
      {count > 0 && (
        <div className="absolute -top-2 -right-2 bg-black text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
          {count > 99 ? "99+" : count}
        </div>
      )}
    </div>
  );
  return (
    <div className="min-h-screen "> 
    
      {/* Main content area */}
      <main className="flex-1 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Content goes here */}
          <div className="bg-black/35 backdrop-blur-sm rounded-2xl p-8 mt-8">
            <div className="text-center text-white">
              <h2 className="text-2xl font-bold mb-4">مرحباً بك في الشهيرة</h2>
              <p className="text-white/80 mb-6">
                استخدم البحث أعلاه للعثور على ما تبحث عنه أو أدخل النص للمعالجة
              </p>
              <div className=" overflow-hidden rounded-lg" ref={emblaRef}>
                <div className=" flex ">
                  {sliderImages.map((image, i) => (
                    <div className=" min-w-full relative h-[200px] sm:h-[300px]" key={i}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
              {textInput && (
                <div className="mt-6 p-4 bg-white/10 rounded-lg">
                  <h3 className="font-semibold mb-2">النص المدخل:</h3>
                  <p className="text-white/80">{textInput}</p>
                </div>
              )}

              {/* Demo buttons to change counters */}
              <div className="mt-8 flex justify-center space-x-4 space-x-reverse">
                <button
                  onClick={() => setCartCount(cartCount + 1)}
                  className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
                >
                  إضافة للسلة
                </button>
                <button
                  onClick={() => setFavoritesCount(favoritesCount + 1)}
                  className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
                >
                  إضافة للمفضلة
                </button>
                <button
                  onClick={() => {
                    setCartCount(0);
                    setFavoritesCount(0);
                  }}
                  className="bg-red-500/20 text-white px-4 py-2 rounded-lg hover:bg-red-500/30 transition-colors"
                >
                  إعادة تعيين
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div className="flex flex-wrap justify-center items-center gap-16">
        {/* العنصر 1 */}
        <div className="flex items-center">
          <div className="text-right mr-4">
            <h1 className="font-semibold text-xl">الدفع عند التوصيل</h1>
            <p className="text-xs sm:text-sm">توصيل سريع</p>
          </div>
          <Image
            src="/securePayment.svg"
            width={75}
            height={75}
            alt="customer"
          />
        </div>

        {/* العنصر 2 */}
        <div className="flex items-center">
          <div className="text-right mr-4">
            <h1 className="font-semibold text-xl">منتجات جديدة</h1>
            <p className="text-xs sm:text-sm">كل يوم</p>
          </div>
          <Image src="/onlyTheBest.svg" width={75} height={75} alt="discount" />
        </div>

        {/* العنصر 3 */}
        <div className="flex items-center">
          <div className="text-right mr-4">
            <h1 className="font-semibold text-xl">خدمة الزبائن</h1>
            <p className="text-xs sm:text-sm">ممتازة</p>
          </div>
          <Image src="/customerCare.svg" width={75} height={75} alt="quality" />
        </div>

        {/* العنصر 4 */}
        <div className="flex items-center">
          <div className="text-right mr-4">
            <h1 className="font-semibold text-xl">افضل الماركات</h1>
            <p className="text-xs sm:text-sm">بافضل الاسعار</p>
          </div>
          <Image src="/bestPrice.svg" width={75} height={75} alt="support" />
        </div>
      </div>
      <div className="relative w-full my-10">
        <h1 className="text-lg font-bold text-right mr-44">وصل حديثًا</h1>

        
        <div className="h-[0.1rem] w-[1100px] bg-gray-200 my-5 ml-52 mr-96"></div>

        
        <button className="absolute -top-3 left-56 bg-black text-white px-4 py-2 rounded-full shadow-lg hover:bg-gray-800 transition cursor-pointer">
          <span>←</span>
          عرض المزيد
        </button>
      </div>
      <div
        style={{
          display: "flex",
          gap: "16px",
          overflowX: "auto",
          overflowY: "hidden",
          padding: "16px",
          scrollBehavior: "smooth",
          scrollbarWidth: "none", 
          msOverflowStyle: "none", 
        }}
        className="hide-scrollbar"
      >
        
       {products.map((product) => (

<Card
sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 , 
  cursor: "pointer", }} className="product-card" 
  key={product.id}
>

  

<CardMedia sx={{ height: 384 }} image="/oneperfum.webp" className="card-media"   />
<CardContent>
  <Typography  gutterBottom variant="h6" component="div" >
    {product.name}
    </Typography>
  
  <Typography gutterBottom variant="h4" component="div">
    عطر ايدول باور اودي بارفيوم
    
  </Typography>
  <h1>{product.price}</h1>
  <Button style={{background:"black", color:"white"}} color="primary" onClick={()=> handleAddClick(product)} >اضافة الى السلة </Button>
</CardContent>

</Card>
       ))}

        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }} className="product-card"
        >
          <CardMedia sx={{ height: 384 }} image="towPerfum.webp" className="card-media" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              ميسادوا ميلانو
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              احمر الخدود السائل فلش أوف لايت 8 مل
            </Typography>
            <h1>28,000 IQD</h1>
          </CardContent>
        </Card>

        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="threePerfum.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              ميسادوا ميلانو
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              احمر الخدود السائل فلاش أوف بلاش 8 مل
            </Typography>
            <h1>28,000 IQD</h1>
          </CardContent>
        </Card>

        {/* يمكنك إضافة المزيد من البطاقات هنا */}
        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="fiveitems.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              ميبيلين
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              هايلايتر سائل صن كيسر
            </Typography>
            <h1>21,750 IQD</h1>
          </CardContent>
        </Card>
        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="sixitems.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              لوريال باريس
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              احمر الشفاه السائل المقاوم للماء إنفيليبل 4.3 مل
            </Typography>
            <h1>28,000 IQD</h1>
          </CardContent>
        </Card>
        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="svenitems.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              ميبيلين
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              أحمر خدود سائل مات صن كيسر
            </Typography>
            <h1>21,750 IQD</h1>
          </CardContent>
        </Card>
        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="eghititmes.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              شيسيدو
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              سيروم الوجه المعزز ألتيميون باور إنفوسينج
            </Typography>
            <h1>21,750 IQD</h1>
          </CardContent>
        </Card>
      </div>
      <div className="relative w-full my-10">
        <h1 className="text-lg font-bold text-right mr-44">الاكثر مبيعًا </h1>

        
        <div className="h-[0.1rem] w-[1100px] bg-gray-200 my-5 ml-52 mr-96"></div>

        
        <button className="absolute -top-3 left-56 bg-black text-white px-4 py-2 rounded-full shadow-lg hover:bg-gray-800 transition cursor-pointer">
          <span>←</span>
          عرض المزيد
        </button>
      </div>
      <div
        style={{
          scrollbarWidth: "none", 
          msOverflowStyle: "none", 
          paddingBottom: "300px",
        }}
        className="hide-scrollbar flex gap-4 overflow-x-auto px-4 hide-scrollbar scroll-smooth sm:justify-center flex-nowrap "
      >
        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="/oneperfum.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div" >
              لانكوم
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              عطر ايدول باور اودي بارفيوم
            </Typography>
            <h1 className="price-text">149,500 IQD</h1>
          </CardContent>
        </Card>

        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="towPerfum.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              ميسادوا ميلانو
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              احمر الخدود السائل فلش أوف لايت 8 مل
            </Typography>
            <h1>28,000 IQD</h1>
          </CardContent>
        </Card>

        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="threePerfum.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              ميسادوا ميلانو
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              احمر الخدود السائل فلاش أوف بلاش 8 مل
            </Typography>
            <h1>28,000 IQD</h1>
          </CardContent>
        </Card>

        {/* يمكنك إضافة المزيد من البطاقات هنا */}
        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="fiveitems.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              ميبيلين
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              هايلايتر سائل صن كيسر
            </Typography>
            <h1>21,750 IQD</h1>
          </CardContent>
        </Card>
        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="sixitems.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              لوريال باريس
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              احمر الشفاه السائل المقاوم للماء إنفيليبل 4.3 مل
            </Typography>
            <h1>28,000 IQD</h1>
          </CardContent>
        </Card>
        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="svenitems.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              ميبيلين
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              أحمر خدود سائل مات صن كيسر
            </Typography>
            <h1>21,750 IQD</h1>
          </CardContent>
        </Card>
        <Card
          sx={{ minWidth: 354, maxWidth: 354, direction: "rtl", flexShrink: 0 }}
        >
          <CardMedia sx={{ height: 384 }} image="eghititmes.webp" />
          <CardContent>
            <Typography gutterBottom variant="h6" component="div">
              شيسيدو
            </Typography>
            <Typography gutterBottom variant="h4" component="div">
              سيروم الوجه المعزز ألتيميون باور إنفوسينج
            </Typography>
            <h1>21,750 IQD</h1>
          </CardContent>
        </Card>
      </div>

      <div className="relative w-full">
        <Image src="/download.webp" width={1440} height={480} alt="add" />

        
        <div
          style={{ direction: "rtl" }}
          className="absolute inset-0 flex items-center justify-center text-white text-center"
        >
          <div className="max-w-2xl px-4">
            <h1 className="text-4xl md:text-5xl font-semibold mb-4 text-black pr-96">
              قم بتنزيل تطبيق الشهيرة
            </h1>
            <p className="text-lg mb-6 text-black pr-96">
              معلوماتنا المحدثة للحصول على تجربة تسوق أفضل
            </p>

            {/* أزرار التطبيق */}
            <div className="flex gap-4 justify-center pr-96">
              <Image
                width={150}
                height={44}
                src="/app-store.svg"
                alt="App Store"
              />
              <Image
                width={150}
                height={44}
                src="/google-play.svg"
                alt="Google Play"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="relative w-full my-10">
        <h1 className="text-lg font-bold text-right mr-44">البراندات</h1>

        
        <div className="h-[0.1rem] w-[1100px] bg-gray-200 my-5 ml-52 mr-96"></div>

        
        <button className="text-white px-4 py-2 rounded-full shadow hover:bg-gray-800 transition">
          <span>←</span>
          عرض المزيد
        </button>
      </div>
      <div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 px-4 max-w-6xl mx-auto pb-11"
      >
        <Card
          sx={{
            minWidth: 200,
            maxWidth: 200,
            height: 120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e0e0e0",
            borderRadius: "16px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            cursor: "pointer",
            "&:hover": {
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            },
          }}
          className="brand-card"
        >
          <CardContent sx={{ textAlign: "center", padding: "8px !important" }} className="brand-logo">
            <Image
              src="/lancome.webp"
              width={101.2}
              height={122}
              alt="lancome"
            />
          </CardContent>
        </Card>

        <Card
          sx={{
            minWidth: 200,
            maxWidth: 200,
            height: 120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e0e0e0",
            borderRadius: "16px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            cursor: "pointer",
            "&:hover": {
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            },
          }}
          className="brand-card"
        >
          <CardContent sx={{ textAlign: "center", padding: "8px !important" }} className="brand-logo"> 
            <Image
              src="/clarins.webp"
              width={101.2}
              height={122}
              alt="clarins"
            />
          </CardContent>
        </Card>

        <Card
          sx={{
            minWidth: 200,
            maxWidth: 200,
            height: 120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e0e0e0",
            borderRadius: "16px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            cursor: "pointer",
            "&:hover": {
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            },
          }}
          className="brand-card"
        >
          <CardContent sx={{ textAlign: "center", padding: "8px !important" }} className="brand-logo">
            <Image
              src="/mesauda.webp"
              width={101.2}
              height={122}
              alt="mesauda"
            />
          </CardContent>
        </Card>

        <Card
          sx={{
            minWidth: 200,
            maxWidth: 200,
            height: 120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e0e0e0",
            borderRadius: "16px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            cursor: "pointer",
            "&:hover": {
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            },
          }}
          className="brand-card"
        >
          <CardContent sx={{ textAlign: "center", padding: "8px !important" }} className="brand-logo">
            <Image
              src="/hudabeauty.webp"
              width={101.2}
              height={122}
              alt="huda"
            />
          </CardContent>
        </Card>

        <Card
          sx={{
            minWidth: 200,
            maxWidth: 200,
            height: 120,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e0e0e0",
            borderRadius: "16px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            cursor: "pointer",
            "&:hover": {
              boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
            },
          }}
          className="brand-card"
        >
          <CardContent sx={{ textAlign: "center", padding: "8px !important" }} className="brand-logo">
            <Image
              src="/maybelline.webp"
              width={101.2}
              height={122}
              alt="maybelline"
            />
          </CardContent>
        </Card>
      </div>
      {/* Footer */}
      <footer className="bg-black text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 ">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmZmZmYiLz4KPC9zdmc+')] opacity-20"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
              {/* Logo Section */}
              <div className="lg:col-span-2 text-center lg:text-right">
                <div className="mb-6">
                  <Image
                    src="/shaheera.svg"
                    width={200}
                    height={144}
                    alt="shaheera"
                  />
                  <div className="text-6xl font-bold text-white mt-2">6664</div>
                </div>

                {/* App Download Buttons */}
                <div className="space-y-4">
                  <Link
                    href="/download/google-play"
                    className="flex items-center justify-center lg:justify-start space-x-3 space-x-reverse backdrop-blur-sm   px-4 py-3 transition-all duration-300 group"
                  >
                    <Image
                      src="/google-play.svg"
                      width={137.31}
                      height={40.7}
                      alt="google paly"
                    />
                    <div className="text-sm"></div>
                  </Link>

                  <Link
                    href="/download/app-store"
                    className="flex items-center justify-center lg:justify-start space-x-3 space-x-reversebackdrop-blur-sm  rounded-lg px-4 py-3transition-all duration-300 group"
                  >
                    <Image
                      src="app-store.svg"
                      width={137.31}
                      height={40.7}
                      alt="app-store"
                      style={{ color: "transparent" }}
                    />
                    <div className="text-sm"></div>
                  </Link>
                </div>
              </div>

              {/* Footer Links Sections */}
              {footerSections.map((section, index) => (
                <div key={index} className="space-y-4">
                  <h3 className="text-lg font-semibold text-white relative pb-2">
                    {section.title}
                    <span className="absolute bottom-0 right-0 w-12 h-0.5 bg-gradient-to-l from-pink-500 to-purple-500"></span>
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link
                          href={link.href}
                          className="text-gray-300 hover:text-white hover:translate-x-1 transition-all duration-300 text-sm block py-1"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-white/10 py-8">
            <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
              {/* Contact Info */}
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-8 sm:space-x-reverse text-sm text-gray-300">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <span>📧</span>
                  <span>info@alshaheera.com</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <span>📞</span>
                  <span>6664</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>

  );
  }