"use client"
import Image from "next/image";
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useState } from 'react';

export default function HomePage() {
  // State منفصل لكل قسم رئيسي
  const [expandedSections, setExpandedSections] = useState({});
  const [expandedSubItems, setExpandedSubItems] = useState({});
  
  const categories = [
    { name: "غسول الجسم   ", id: "women" },
    { name: "مقشر & قناع", id: "eyes" },
    { name: " صابون & غسول اليدين", id: "lips" },
    { name: " النقع & الفقاعات ", id: "mouth" },
    { name: "مانع التعرق ", id: "mouth" },
    { name: " سبلاش ", id: "mouth" },
    { name: " الترطيب ", id: "mouth" },
    { name: " زيوت  ", id: "mouth" },
    { name: " التبييض   ", id: "mouth" },
    { name: " شد الجسم & التشققات   ", id: "mouth" },
    { name: "الحماية من الشمس ", id: "mouth" },
    { name: " تسمير الجسم ", id: "mouth" },
    { name: " بودرة الجسم ", id: "mouth" },
    { name: " العناية بالمناطق الحساسة ", id: "mouth" },
    { name: " ازالة الشعر ", id: "mouth" },
    { name: " العناية باليدين  ", id: "mouth" },
    { name: " الاضافر", id: "mouth" },
    { name: " العناية بالقدم ", id: "mouth" },
    { name: "الادوات & الأجهزة ", id: "mouth" },
    { name: " بكجات ", id: "mouth" },
  ];

  const subItems = [
    { 
      name: 'الوجه',
      id: 'face-creams',
      subItems: ['غسول الوجه', 'مقشر', 'قناع', 'تونر', 'حليب']
    },
    { 
      name: 'العيون',
      id: 'serums',
      subItems: ['مرطب &مضاد للتعب', 'الهالات الداكنة & الانتفاخات', 'الخطوط & التجاعيد', 'مكافحة الشيخوخة']
    },
    { 
      name: 'الشفاه',
      id: 'cleansers',
      subItems: ['قناع& مقشر', 'مرطب شفاه', 'زيوت']
    },
    { 
      name: 'العناية بالفم ',
      id: 'sunscreen',
      subItems: ['معجون اسنان ', 'فرش اسنان']
    },
    
  ];
  const subItems2 = [
    { 
      name: 'الوجه',
      id: 'makeup-face',
      subItems: ['برايمر', 'كريم اساس']
    },
    {
      name:'الحواجب',
      id:"makeup-eyebrows",
      subItems:['قلم', 'جل ' , 'باودر الحواجب ' , 'ماسكارا & معالج']
    },
  {
    name:'العيون',
    id:'makeup-eyes',
    subItems:['كونسيلر تحت العين ', 'برايمر']

  },
  {
    name:'الخدود',
    id:'makeup-cheeks',
    subItems:['احمر خدود ', 'اضاءة']

  },
  {
    name:'الشفاه',
    id:'makeup-lips',
    subItems:['مرطب شفاه ', 'برايمر']

  },
  {
    name:'مثبت مكياج',
    id:'makeup-setting',
    subItems:['مرطب شفاه ', 'برايمر']

  },
  ];
  const subItems3 = [
    { 
      name: 'العناية بالشعر',
      id: 'hair-care',
      subItems: ['  جميع انواع الشعر', 'الشعر الجاف', 'الشعر الدهني', 'الشعر المتضرر', 'الشعر الكثيف والخشن ']
    },
    { 
      name: 'تصفيف الشعر',
      id: 'hair-styling',
      subItems: ['حماية من الحرارة ', 'رغوة', 'بخاخ']
    },
    { 
      name: 'عطور الشعر',
      id: 'hair-perfumes',
    },
    { 
      name: 'اصباغ الشعر',
      id: 'hair-dyes',
    },
    { 
      name: 'معالج الشعر',
      id: 'hair-treatment',
    },
    { 
      name: 'اجهزة الشعر الكهربائية ',
      id: 'hair-devices',
      
    }
  ];
  const subItems4 = [
    { 
      name: 'نسائي',
      id: 'perfume-face-creams',
      subItems: ['العطور', 'عطور الشعر', ' عطور زيتية', 'كل البكجات  ']
    },
    { 
      name: ' رجالي',
      id: 'perfume-serums',
      subItems: [' العطور', 'بعد الحلاقة & كولونيا  ', 'عطور زيتية ', 'مانع التعرق & معطر الجسم  ']
    },
    { 
      name: ' عطور النيش',
      id: 'perfume-cleansers',
      subItems: ['  نسائي ', 'رجالي', '  للجنسين']
    },
    { 
      name: 'اطفال ',
      id: 'perfume-sunscreen',
      subItems: [' البنات', ' الأولاد  ']
    },
  ];
  const subItems5 = [
    { 
      name: ' غسول الجسم',
      id: 'body-face-creams',
    },
    { 
      name: ' مقشر & قناع ',
      id: 'body-serums',
    },
    { 
      name: ' صابون & غسول اليدين ',
      id: 'body-cleansers',
    },
    { 
      name: ' النقع & الفقاعات',
      id: 'body-sunscreen',
    },
    { 
      name: ' مانع التعرق',
      id: 'body-exfoliants',
      subItems: ['رول ']
    },
    { 
      name: 'سبلاش',
      id: 'body-masks',
      subItems: ['ماسك مرطب', 'ماسك تنظيف', 'ماسك مهدئ', 'ماسك مضاد للشيخوخة']
    }
  ];
  const subItems6 = [
    { 
      name: ' العدسات اللاصقة ',
      id: 'lenses-face-creams',
    },
    { 
      name: ' سائل العدسات اللاصقة ',
      id: 'lenses-serums',
      subItems: ['سيروم فيتامين C', 'سيروم حمض الهيالورونيك', 'سيروم الريتينول', 'سيروم النياسيناميد']
    },
    
  ];
  const subItems7 = [
    { 
      name: ' الوجه',
      id: 'men-face-creams',
      subItems: [' منظف الوجه', ' ترطيب', ' مكافحة الشيخوخة']
    },
    { 
      name: ' العيون',
      id: 'men-serums',
      subItems: [' الهالات الداكنة & الانتفاخ & علامات التعب ', 'مكافحة الشيخوخة   ', ' اللحية','الحماية من الشمس ' , 'العناية بالشعر ' , 'العناية بالجسم']
    },
  ];
  const subItems8 = [
    { 
      name: 'البنات  ',
      id: 'kids-face-creams',
      subItems: ['الحماية من الشمس  ', '  العناية بالشعر & الجسم', ' مانع التعرق ', ' فرش & معجون الاسنان' , 'ادوات ']
    },
    { 
      name: 'الاولاد ',
      id: 'kids-serums',
      subItems: ['الحماية من الشمس ', '  العناية بالشعر & الجسم ', ' مانع ', 'فرش & معجون الاسنان ']
    },
    { 
      name: ' حديثي الولادة ',
      id: 'kids-cleansers',
      subItems: ['شامبو & بلسم ', ' ترطيب ', 'زيوت  ']
    },
  ];
  const subItems9 = [
    { 
      name: 'نساء',
      id: 'accessories-face-creams',
      subItems: ['رموش صناعية & صمغ رموش  ', 'كريم مضاد للتجاعيد', 'كريم ليلي', 'كريم نهاري']
    },
  ];
  const subItems10 = [
    { 
      name: ' الشموع ',
      id: 'home-perfume-face-creams',
    },
    { 
      name: 'بخور  & مباخر ',
      id: 'home-perfume-serums',
    },
    { 
      name: 'معطرات المنزل  والأجهزة الإلكترونية',
      id: 'home-perfume-cleansers',
    },
  ];

  // Function للتحكم بالأقسام الرئيسية
  const toggleSection = (sectionId) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionId]: !prev[sectionId]
    }));
  };

  const toggleSubItem = (itemId) => {
    setExpandedSubItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  // Component لإنشاء قسم قابل للتوسيع
  const ExpandableSection = ({ title, sectionId, subItems }) => (
    <div className="max-w-6xl mx-auto mt-8">
      <div className="px-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <button
            onClick={() => toggleSection(sectionId)}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
          >
            <span className="text-right font-medium text-gray-800 text-xl">
              {title}
            </span>
            <div className="flex items-center">
              {expandedSections[sectionId] ? (
                <RemoveIcon className="text-gray-600" />
              ) : (
                <AddIcon className="text-gray-600" />
              )}
            </div>
          </button>

          {/* Sub Items */}
          {expandedSections[sectionId] && (
            <div className="border-t border-gray-200 bg-gray-50">
              {subItems.map((item, index) => (
                <div key={index} className="border-b border-gray-100 last:border-b-0">
                  {/* Sub Item Button */}
                  <button
                    onClick={() => toggleSubItem(item.id)}
                    className="w-full flex items-center justify-between p-4 hover:bg-white transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                  >
                    <span className="text-right text-gray-700 text-lg">
                      {item.name}
                    </span>
                    {item.subItems && (
                      <>
                        {expandedSubItems[item.id] ? (
                          <RemoveIcon className="text-gray-500" />
                        ) : (
                          <AddIcon className="text-gray-500" />
                        )}
                      </>
                    )}
                  </button>

                  {/* Sub-Sub Items */}
                  {expandedSubItems[item.id] && item.subItems && (
                    <div className="bg-gray-100 border-t border-gray-200">
                      {item.subItems.map((subSubItem, subIndex) => (
                        <div
                          key={subIndex}
                          className="flex items-center justify-between p-3 pl-8 hover:bg-white transition-colors duration-200 cursor-pointer border-b border-gray-200 last:border-b-0"
                        >
                          <span className="text-right text-gray-600 text-base">
                            {subSubItem}
                          </span>
                          <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Header */}
      <div className="flex justify-end pr-24 pt-11">
        <h1 className="font-medium text-gray-600">Home/ Categories</h1>
      </div>
      
      <div className="flex justify-end pr-24 pt-4 mb-8">
        <h1 className="font-medium text-xl flex items-center gap-2">
           العناية بالجسم 
          <span className="text-2xl">↑</span>
        </h1>
      </div>

      {/* Categories Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 gap-4 px-4">
          {categories.map((category, index) => (
            <button
              key={category.id}
              className="bg-black text-white rounded-xl flex justify-center items-center cursor-pointer h-[78px] w-full relative overflow-hidden"
            >
              <Image
                width={408}
                height={78}
                src="/pattern.png"
                alt={`خلفية ${category.name}`}
                className="absolute inset-0 w-full h-full object-cover opacity-20"
              />
              <span className="relative z-10 text-lg font-medium">
                {category.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Expandable Sections */}
      <ExpandableSection title="العناية بالبشرة" sectionId="skincare" subItems={subItems} />
      <ExpandableSection title="مكياج" sectionId="makeup" subItems={subItems2} />
      <ExpandableSection title="الشعر" sectionId="hair" subItems={subItems3} />
      <ExpandableSection title="العطور" sectionId="perfumes" subItems={subItems4} />
      <ExpandableSection title="العناية بالجسم" sectionId="bodycare" subItems={subItems5} />
      <ExpandableSection title="العدسات اللاصقة" sectionId="lenses" subItems={subItems6} />
      <ExpandableSection title="العناية بالرجال" sectionId="mencare" subItems={subItems7} />
      <ExpandableSection title="الاطفال" sectionId="kids" subItems={subItems8} />
      <ExpandableSection title="الاكسسوارات" sectionId="accessories" subItems={subItems9} />
      <ExpandableSection title="عطور منزلية" sectionId="homeperfumes" subItems={subItems10} />
    </div>
  );
}