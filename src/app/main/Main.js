"use client"
import React, { useState, useEffect } from "react";
import { Search, Globe, ChevronDown, ChevronLeft, ChevronRight, ShoppingBag, Heart, User, Link } from "lucide-react";
import Image from "next/image";

export default function Main() {
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("English");
  const [cartCount, setCartCount] = useState(3);
  const [favoritesCount, setFavoritesCount] = useState(7);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [imageError, setImageError] = useState({});

  // Navigation items
  const navItems = [
    { title: 'الرئيسية', href: '/' },
    { 
      title: 'العناية بالبشرة', 
      href: '/skincare',
      dropdown: [
        { title: ' الوجه', href: '/skincare/cleansers' },
        { title: 'العيون', href: '/skincare/moisturizers' },
        { title: ' الشفاه', href: '/skincare/sunscreen' },
        { title: 'العناية بالفم', href: '/skincare/serums' },
        { title: ' اخرى', href: '/skincare/othres' },
        { title: ' بكجات', href: '/skincare/othres' },
      ]
    },
    { 
      title: 'المكياج', 
      href: '/makeup',
      dropdown: [
        { title: ' الوجه ', href: '/makeup/foundation' },
        { title: ' الحواجب', href: '/makeup/lipstick' },
        { title: ' العيون', href: '/makeup/eyeshadow' },
        { title: 'الخدود', href: '/makeup/mascara' },
        { title: 'الشفاه', href: '/makeup/mascara' },
        { title: 'مثبت المكياج', href: '/makeup/mascara' },
        { title: ' مزيل المكياج', href: '/makeup/mascara' },
        { title: 'الاضافر', href: '/makeup/mascara' },
        { title: 'بكجات', href: '/makeup/mascara' },
      ]
    },
    { 
      title: 'الشعر', 
      href: '/hair',
      dropdown: [
        { title: 'العناية بالشعر', href: '/hair/shampoo' },
        { title: 'تصفيف الشعر', href: '/hair/conditioner' },
        { title: ' عطور الشعر', href: '/hair/oils' },
        { title: 'اصباغ الشعر', href: '/hair/styling' },
        { title: 'معالج الشعر', href: '/hair/styling' },
        { title: 'اجهزة الشعر الكهربائية', href: '/hair/styling' },
        { title: ' ادوات الشعر', href: '/hair/styling' },
        { title: 'شامبو جاف  بخاخ', href: '/hair/styling' },
        { title: ' اخرى', href: '/hair/styling' },
        { title: ' بكجات', href: '/hair/styling' },
      ]
    },
    { 
      title: 'العطور', 
      href: '/perfumes',
      dropdown: [
        { title: 'نسائي', href: '/perfumes/women' },
        { title: ' رجالي', href: '/perfumes/men' },
        { title: 'عطور نيش', href: '/perfumes/unisex' },
        { title: ' اطفال', href: '/perfumes/natural' }
      ]
    },
    { 
      title: 'العناية بالجسم', 
      href: '/body-care',
      dropdown: [
        { title: 'غسول الجسم', href: '/body-care/women' },
        { title: 'مقشر & قناع', href: '/body-care/men' },
        { title: 'صابون & غسول اليدين', href: '/body-care/unisex' },
        { title: 'النقع & الفقاعات', href: '/body-care/natural' }
      ]
    },
    { 
      title: 'العدسات اللاصقة ', 
      href: '/Contact-lenses',
      dropdown: [
        { title: 'عطور نسائية', href: '/contact-lenses/women' },
        { title: 'عطور رجالية', href: '/contact-lenses/men' },
        { title: 'عطور مشتركة', href: '/contact-lenses/unisex' },
        { title: 'عطور طبيعية', href: '/contact-lenses/natural' }
      ]
    },
    { 
      title: ' العناية بالرجال ', 
      href: '/man-care',
      dropdown: [
        { title: 'عطور نسائية', href: '/man-care/women' },
        { title: 'عطور رجالية', href: '/man-care/men' },
        { title: 'عطور مشتركة', href: '/man-care/unisex' },
        { title: 'عطور طبيعية', href: '/man-care/natural' }
      ]
    },
    { 
      title: 'الاطفال', 
      href: '/kids',
      dropdown: [
        { title: 'عطور نسائية', href: '/kids/women' },
        { title: 'عطور رجالية', href: '/kids/men' },
        { title: 'عطور مشتركة', href: '/kids/unisex' },
        { title: 'عطور طبيعية', href: '/kids/natural' }
      ]
    },
    { 
      title: 'الاكسسوارات', 
      href: '/accessories',
      dropdown: [
        { title: 'عطور نسائية', href: '/accessories/women' },
        { title: 'عطور رجالية', href: '/accessories/men' },
        { title: 'عطور مشتركة', href: '/accessories/unisex' },
        { title: 'عطور طبيعية', href: '/accessories/natural' }
      ]
    },
    { 
      title: 'عطور منزلية', 
      href: '/Home-fragrances',
      dropdown: [
        { title: 'عطور نسائية', href: '/Home-fragrances/women' },
        { title: 'عطور رجالية', href: '/Home-fragrances/men' },
        { title: 'عطور مشتركة', href: '/Home-fragrances/unisex' },
        { title: 'عطور طبيعية', href: '/Home-fragrances/natural' }
      ]
    },
  ];



  const handleSearch = () => {
    console.log("البحث عن:", searchQuery);
  };

  const toggleLanguage = () => {
    setLanguage(language === "English" ? "العربية" : "English");
  };

  const handleMouseEnter = (index) => {
    setActiveDropdown(index);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const handleImageError = (slideId) => {
    setImageError(prev => ({ ...prev, [slideId]: true }));
  };

  const handleNavigation = (href) => {
    window.location.href = href;
  };
  
  const IconWithBadge = ({ icon: Icon, count, onClick }) => (
    <div className="relative cursor-pointer" onClick={onClick}>
      <Icon className="text-white hover:text-gray-200 transition-colors w-6 h-6" />
      {count > 0 && (
        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
          {count > 99 ? '99+' : count}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-gradient-to-br bg-black/35" >
      {/* Header */}
      <header className="w-full">
        {/* Top Header */}
        <div className="px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            {/* Search and controls on the left */}
            <div className="flex items-center space-x-6 space-x-reverse">
              {/* Language selector */}
              <div
                onClick={toggleLanguage}
                className="flex items-center space-x-2 space-x-reverse bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full cursor-pointer hover:bg-white/20 transition-all duration-300"
              >
                <Globe className="text-white w-5 h-5" />
                <span className="text-white text-sm font-medium">{language}</span>
              </div>

              {/* Login */}
              <a href="#" style={{cursor:"pointer"}}>
              <div className="flex items-center space-x-2 space-x-reverse bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <User className="text-white w-5 h-5" />
                <span className="text-white text-sm font-medium">تسجيل دخول</span>
              </div>
              </a>
              {/* Icons with badges */}
              <div className="flex items-center space-x-4 space-x-reverse  ">
                <div className="bg-white/10 backdrop-blur-sm rounded-full p-2 mr-4">
                  <IconWithBadge 
                    icon={ShoppingBag} 
                    count={cartCount} 
                    onClick={() => console.log('Cart clicked')} 
                  />
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-full p-2">
                  <IconWithBadge 
                    icon={Heart} 
                    count={favoritesCount} 
                    onClick={() => console.log('Favorites clicked')}
                  />
                </div>
              </div>

              {/* Search container */}
              <div className="relative pl-16">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث هنا..."
                  className="w-full sm:w-80 max-w-7xl py-3 pr-12 rounded-full bg-white/90 backdrop-blur-sm border-none outline-none focus:bg-white focus:ring-2 focus:ring-white/50 transition-all duration-300 text-gray-800 placeholder-gray-500"
                  dir="rtl"
                />
                <button
                  onClick={handleSearch}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-800 text-white p-2 rounded-full hover:bg-gray-700 transition-all duration-300"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Logo on the right */}
            <div className="flex items-center">
              <div className="text-white text-right">
                <a href="/">
                  <Image src="/shaheera.svg" width={200} height={144} alt="shaheera" />
                  </a>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Bar */}
        <nav className="bg-black/20 backdrop-blur-sm text-white relative z-50 border-t border-white/10" dir="rtl">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex-wrap items-center justify-center h-14">
              <div className="flex items-center space-x-reverse space-x-1">
                {navItems.map((item, index) => (
                  <div
                    key={index}
                    className="relative"
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={handleMouseLeave}
                  >
                    
                    <button 
                      className="flex items-center px-4 py-2 text-sm font-medium text-white hover:text-gray-300 transition-colors duration-200"
                      onClick={() => handleNavigation(item.href)}
                    >
                      <span className="ml-1">{item.title}</span>
                      {item.dropdown && (
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-200 ${
                            activeDropdown === index ? 'rotate-180' : ''
                          }`} 
                        />
                      )}
                    </button>
                    
                    {/* Dropdown Menu */}
                    {item.dropdown && activeDropdown === index && (
                      <div className="absolute top-full right-0 mt-1 w-56 bg-white shadow-lg rounded-md border border-gray-200 z-50">
                        <div className="py-2">
                          {item.dropdown.map((subItem, subIndex) => (
                            <button
                              key={subIndex}
                              onClick={() => handleNavigation(subItem.href)}
                              className="w-full text-right block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200"
                            >
                              {subItem.title}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                   
                  </div>
                ))}
              </div>
            </div>
          </div>
        </nav>

        
       
      </header>   
      
    </div>
  );
}