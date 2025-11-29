"use client"
const handleAddToCart = (productId) => {
  const existingItemIndex = cartItems.findIndex(item => item.id === productId);
  
  if (existingItemIndex !== -1) {
    handleIncreaseQuantity(productId);
  } else {
    const newItem = { id: productId, quantity: 1 };
    const updatedCart = [...cartItems, newItem];
    setCartItems(updatedCart);
  }
};



import { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import Image from "next/image";
export default function CartPage() {
const [cartItems, setCartItems] = useState([]);
const [couponCode, setCouponCode] = useState('');
const [appliedDiscount, setAppliedDiscount] = useState({ code: '', percentage: 0, amount: 0 });
const router = useRouter();

const products = [
  { 
    id: "1", 
    name: "تينت الشفاه الملكي 7 مل", 
    price: 45000, 
    image: "/oneperfum.webp", // ضع رابط صورتك هنا
    productCode: "338081010124", 
    color: "01" 
  },
  { 
    id: "2", 
    name: "ميسادو", 
    price: 28000, 
    image: "/towPerfum.webp", // ضع رابط صورتك هنا
    productCode: "123456789", 
    color: "02" 
  },
];

const availableCoupons = {
  'SAVE10': { percentage: 10, description: 'خصم 10%' },
  'SAVE20': { percentage: 20, description: 'خصم 20%' },
  'WELCOME15': { percentage: 15, description: 'خصم ترحيبي 15%' }
};
const saveCartToStorage = (updatedCart) => {
  setCartItems(updatedCart);
  localStorage.setItem("cart", JSON.stringify(updatedCart));
};
const calculateSubtotal = () => {
  return cartItems.reduce((total, item) => {
    const product = products.find(p => p.id === item.id);
    if (product) {
      return total + (product.price * (item.quantity || 1));
    }
    return total;
  }, 0);
};

const calculateDiscount = () => {
  if (appliedDiscount.percentage > 0) {
    const subtotal = calculateSubtotal();
    return Math.round((subtotal * appliedDiscount.percentage) / 100);
  }
  return 0;
};

const calculateTotal = () => {
  return calculateSubtotal() - calculateDiscount();
};

const handleApplyCoupon = () => {
  if (couponCode.trim()) {
    const coupon = availableCoupons[couponCode.toUpperCase()];
    if (coupon) {
      setAppliedDiscount({
        code: couponCode.toUpperCase(),
        percentage: coupon.percentage,
        amount: 0
      });
      setCouponCode('');
    } else {
      alert('كوبون غير صحيح. الكوبونات المتاحة: SAVE10, SAVE20, WELCOME15');
    }
  } else {
    alert('يرجى إدخال رمز الكوبون');
  }
};

const removeDiscount = () => {
  setAppliedDiscount({ code: '', percentage: 0, amount: 0 });
  setCouponCode('');
};

const handleRemoveFromCart = (id) => {
  const updatedCart = cartItems.filter((item) => item.id !== id);
  saveCartToStorage(updatedCart);
};

const handleIncreaseQuantity = (id) => {
  const updatedCart = cartItems.map((item) => {
    if (item.id === id) {
      return { ...item, quantity: (item.quantity || 1) + 1 };
    }
    return item;
  });
  saveCartToStorage(updatedCart);
};

const handleDecreaseQuantity = (id) => {
  const updatedCart = cartItems.map((item) => {
    if (item.id === id && (item.quantity || 1) > 1) {
      return { ...item, quantity: (item.quantity || 1) - 1 };
    }
    return item;
  });
  saveCartToStorage(updatedCart);
};

const handleProceedToCheckout = () => {
  if (cartItems.length === 0) {
    alert('السلة فارغة');
    return;
    const query = new URLSearchParams(products).toString();
  router.push(`/cart/address?${query}`);
  }

  // تحضير بيانات الطلب للإرسال إلى صفحة العنوان
  const orderData = {
    items: cartItems.map(item => {
      const product = products.find(p => p.id === item.id);
      return {
        ...item,
        ...product,
        totalPrice: product.price * (item.quantity || 1)
      };
    }),
    subtotal: calculateSubtotal(),
    discount: {
      code: appliedDiscount.code,
      percentage: appliedDiscount.percentage,
      amount: calculateDiscount()
    },
    total: calculateTotal(),
    itemCount: cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0)
  };

  // حفظ البيانات في localStorage للوصول إليها في الصفحة التالية
  localStorage.setItem('orderData', JSON.stringify(orderData));
  
  // التنقل إلى صفحة العنوان
  router.push('/cart/address');
};
const handleGoTohome = () => {
  router.push("/")
}
useEffect(() => {
  // تحميل السلة من localStorage
  const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
  console.log("عناصر السلة المحملة:", storedCart);
  setCartItems(storedCart);
  
  // إذا كانت السلة فارغة، أضف منتج واحد للاختبار
  if (storedCart.length === 0) {
    const testCart = [{ id: "1", quantity: 1 }];
    setCartItems(testCart);
    localStorage.setItem("cart", JSON.stringify(testCart));
  }
}, []);

return (
  <div className="min-h-screen bg-gray-50" style={{ fontFamily: 'Arial, sans-serif' }}>
    {/* Header */}
    <div className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Image src="shaheera.svg" width={130} height={84} alt="shaheera" />
          </div>
          <div className="text-sm text-gray-600">متابعة التسوق</div>
        </div>
      </div>
    </div>

    {/* Progress Steps */}
    <div className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
              <span className="mr-2 text-sm font-medium">حقيبة التسوق</span>
            </div>
            <div className="w-16 h-px bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-sm">2</div>
              <span className="mr-2 text-sm text-gray-500">عنوان الشحن</span>
            </div>
            <div className="w-16 h-px bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-sm">3</div>
              <span className="mr-2 text-sm text-gray-500">الدفع</span>
            </div>
            <div className="w-16 h-px bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-sm">4</div>
              <span className="mr-2 text-sm text-gray-500">شكرا لك</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Main Content */}
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold">
                المجموع الفرعي للمنتجات (1 المنتجات) IQD 45,000
              </h2>
            </div>

            {/* Product Items */}
            {cartItems.map((item, index) => {
              const productData = products.find((p) => p.id === item.id);
              if (!productData) return null;
              
              const quantity = item.quantity || 1;
              const totalItemPrice = productData.price * quantity;

              return (
                <div key={index} className="p-6 border-b last:border-b-0">
                  <div className="flex gap-6">
                    {/* Product Image */}
                    <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                      width={144}
                      height={144}
                        src={productData.image} 
                        alt={productData.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // في حالة فشل تحميل الصورة، اعرض ايموجي
                          e.target.style.display = 'none';
                          e.target.nextElementSibling.style.display = 'flex';
                        }}
                      />
                      
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <div className="mb-4">
                        <h3 className="font-semibold text-lg mb-2">{productData.name}</h3>
                        <div className="text-sm text-gray-600 space-y-1">
                          <div>رقم المنتج: {productData.productCode}</div>
                          <div>اللون: {productData.color}</div>
                          <div>السعر: {productData.price.toLocaleString()}</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center border rounded-md">
                          <button 
                            onClick={() => handleDecreaseQuantity(item.id)}
                            disabled={quantity <= 1}
                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
                          >
                            -
                          </button>
                          <select 
                            value={quantity} 
                            onChange={(e) => {
                              const newQuantity = parseInt(e.target.value);
                              const updatedCart = cartItems.map((cartItem) => {
                                if (cartItem.id === item.id) {
                                  return { ...cartItem, quantity: newQuantity };
                                }
                                return cartItem;
                              });
                              saveCartToStorage(updatedCart);
                            }}
                            className="w-16 h-8 text-center border-x outline-none"
                          >
                            {[...Array(99)].map((_, i) => (
                              <option key={i + 1} value={i + 1}>{i + 1}</option>
                            ))}
                          </select>
                          <button 
                            onClick={() => handleIncreaseQuantity(item.id)}
                            className="w-8 h-8 flex items-center justify-center hover:bg-gray-100"
                          >
                            +
                          </button>
                        </div>

                        <div className="text-right">
                          <label className="flex items-center text-sm text-gray-600 mb-2">
                            <input type="checkbox" className="ml-2" />
                            تغليف كهدية
                          </label>
                          <div className="flex gap-2">
                            <button className="text-sm text-green-600 hover:underline">تعديل</button>
                            <button 
                              onClick={() => handleRemoveFromCart(item.id)}
                              className="text-sm text-red-600 hover:underline"
                            >
                              حذف
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

           
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold mb-6">المجموع</h3>

            {/* Coupon Section */}
            <div className="mb-6">
              <div className="flex border rounded-lg overflow-hidden">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="المجموع"
                  className="flex-1 px-4 py-3 outline-none text-sm"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleApplyCoupon();
                    }
                  }}
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-6 py-3 bg-black text-white hover:bg-gray-800 text-sm"
                >
                  تطبيق الكوبون
                </button>
              </div>
              <div className="text-xs text-gray-500 mt-2">
                كوبونات التجربة: SAVE10, SAVE20, WELCOME15
              </div>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-3 mb-6">
              <div className="text-lg">
                <span>{calculateSubtotal().toLocaleString()}</span>
              </div>

              {appliedDiscount.code && (
                <div className="flex justify-between items-center py-2 text-green-600">
                  <span className="flex items-center">
                    خصم {appliedDiscount.code} (-{appliedDiscount.percentage}%)
                    <button
                      onClick={removeDiscount}
                      className="ml-2 text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </span>
                  <span>-{calculateDiscount().toLocaleString()}</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button 
                onClick={handleProceedToCheckout}
                disabled={cartItems.length === 0}
                className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  cartItems.length === 0
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                متابعة الدفع ({calculateTotal().toLocaleString()} IQD)
              </button>
              <button onClick={handleGoTohome}  className="w-full py-3 bg-black text-white rounded-lg hover:bg-gray-800">
                تسوق الآن المزيد
              </button>
            </div>

            {/* Total */}
            <div className="mt-6 pt-4 border-t">
              <div className="text-right">
                <div className="text-2xl font-bold">
                  IQD {calculateTotal().toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">المجموع</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}