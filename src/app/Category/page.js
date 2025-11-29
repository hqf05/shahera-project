"use client"
import Image from "next/image";
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
export default function HomePage() {
  // State منفصل لكل قسم رئيسي
  const [expandedSections, setExpandedSections] = useState({});
  const [expandedSubItems, setExpandedSubItems] = useState({});
    const categories = [
    { name: "غسول الوجه ", id: uuidv4() },
    { name: "مقشر ", id: uuidv4() },
    { name: "قناع ", id: uuidv4() },
    { name: "تونر ", id: uuidv4() },
    { name: "حليب  ", id: uuidv4() },
    { name: " مغذي& مرطب", id: uuidv4() },
    { name: " مكافحة الشيخوخة& التجاعيد  ", id: uuidv4() },
    { name: "التبييض", id: uuidv4() },
    { name: "الحماية من الشمس ", id: uuidv4() },
    { name: " المسامات & الحبوب  ", id: uuidv4() },
    { name: "رذاذ الوجه ", id: uuidv4() },
    { name: " مزيل المكياج ", id: uuidv4() },
    { name: "اجهزة & ادوات  ", id: uuidv4() },
    { name: "بكجات ", id: uuidv4() },
  ];
  const subItems = [
    { name: 'الوجه', id: uuidv4(), subItems: ['غسول الوجه', 'مقشر', 'قناع', 'تونر', 'حليب'] },
    { name: 'العيون', id: uuidv4(), subItems: ['مرطب &مضاد للتعب', 'الهالات الداكنة & الانتفاخات', 'الخطوط & التجاعيد', 'مكافحة الشيخوخة'] },
    { name: 'الشفاه', id: uuidv4(), subItems: ['قناع& مقشر', 'مرطب شفاه', 'زيوت'] },
    { name: 'العناية بالفم ', id: uuidv4(), subItems: ['معجون اسنان ', 'فرش اسنان'] },
  ];
  
  // كرر نفس المبدأ للمصفوفات الأخرى:
  const subItems2 = [
    { name: 'الوجه', id: uuidv4(), subItems: ['برايمر', 'كريم اساس'] },
    { name: 'الحواجب', id: uuidv4(), subItems: ['قلم', 'جل ', 'باودر الحواجب ', 'ماسكارا & معالج'] },
    { name: 'العيون', id: uuidv4(), subItems: ['كونسيلر تحت العين ', 'برايمر'] },
    { name: 'الخدود', id: uuidv4(), subItems: ['احمر خدود ', 'اضاءة'] },
    { name: 'الشفاه', id: uuidv4(), subItems: ['مرطب شفاه ', 'برايمر'] },
    { name: 'مثبت مكياج', id: uuidv4(), subItems: ['مرطب شفاه ', 'برايمر'] },
  ];
  
  const subItems3 = [
    { name: 'العناية بالشعر', id: uuidv4(), subItems: ['  جميع انواع الشعر', 'الشعر الجاف', 'الشعر الدهني', 'الشعر المتضرر', 'الشعر الكثيف والخشن '] },
    { name: 'تصفيف الشعر', id: uuidv4(), subItems: ['حماية من الحرارة ', 'رغوة', 'بخاخ'] },
    { name: 'عطور الشعر', id: uuidv4() },
    { name: 'اصباغ الشعر', id: uuidv4() },
    { name: 'معالج الشعر', id: uuidv4() },
    { name: 'اجهزة الشعر الكهربائية ', id: uuidv4() },
  ];
  
  const subItems4 = [
    { name: 'نسائي', id: uuidv4(), subItems: ['العطور', 'عطور الشعر', ' عطور زيتية', 'كل البكجات  '] },
    { name: ' رجالي', id: uuidv4(), subItems: [' العطور', 'بعد الحلاقة & كولونيا  ', 'عطور زيتية ', 'مانع التعرق & معطر الجسم  '] },
    { name: ' عطور النيش', id: uuidv4(), subItems: ['  نسائي ', 'رجالي', '  للجنسين'] },
    { name: 'اطفال ', id: uuidv4(), subItems: [' البنات', ' الأولاد  '] },
  ];
  
  const subItems5 = [
    { name: ' غسول الجسم', id: uuidv4() },
    { name: ' مقشر & قناع ', id: uuidv4() },
    { name: ' صابون & غسول اليدين ', id: uuidv4() },
    { name: ' النقع & الفقاعات', id: uuidv4() },
    { name: ' مانع التعرق', id: uuidv4(), subItems: ['رول '] },
    { name: 'سبلاش', id: uuidv4(), subItems: ['ماسك مرطب', 'ماسك تنظيف', 'ماسك مهدئ', 'ماسك مضاد للشيخوخة'] },
  ];
  
  const subItems6 = [
    { name: ' العدسات اللاصقة ', id: uuidv4() },
    { name: ' سائل العدسات اللاصقة ', id: uuidv4(), subItems: ['سيروم فيتامين C', 'سيروم حمض الهيالورونيك', 'سيروم الريتينول', 'سيروم النياسيناميد'] },
  ];
  
  const subItems7 = [
    { name: ' الوجه', id: uuidv4(), subItems: [' منظف الوجه', ' ترطيب', ' مكافحة الشيخوخة'] },
    { name: ' العيون', id: uuidv4(), subItems: [' الهالات الداكنة & الانتفاخ & علامات التعب ', 'مكافحة الشيخوخة   ', ' اللحية','الحماية من الشمس ' , 'العناية بالشعر ' , 'العناية بالجسم'] },
  ];
  
  const subItems8 = [
    { name: 'البنات  ', id: uuidv4(), subItems: ['الحماية من الشمس  ', '  العناية بالشعر & الجسم', ' مانع التعرق ', ' فرش & معجون الاسنان' , 'ادوات '] },
    { name: 'الاولاد ', id: uuidv4(), subItems: ['الحماية من الشمس ', '  العناية بالشعر & الجسم ', ' مانع ', 'فرش & معجون الاسنان '] },
    { name: ' حديثي الولادة ', id: uuidv4(), subItems: ['شامبو & بلسم ', ' ترطيب ', 'زيوت  '] },
  ];
  
  const subItems9 = [
    { name: 'نساء', id: uuidv4(), subItems: ['رموش صناعية & صمغ رموش  ', 'كريم مضاد للتجاعيد', 'كريم ليلي', 'كريم نهاري'] },
  ];
  
  const subItems10 = [
    { name: ' الشموع ', id: uuidv4() },
    { name: 'بخور  & مباخر ', id: uuidv4() },
    { name: 'معطرات المنزل  والأجهزة الإلكترونية', id: uuidv4() },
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
           الشعر 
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