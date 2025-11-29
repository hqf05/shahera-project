// ✅ صفحة الدفع PayPage بعد تنسيقها لعرض صورة ومعلومات المنتجات بشكل مفصل

"use client";
import { useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
const paymentMethods = [
  {
    id: 'cod',
    label: 'الدفع عند الاستلام',
    description: 'يمكنك الدفع عند استلام الطلب من المندوب.',
    icon: '💵',
  },
  {
    id: 'card',
    label: 'الدفع بواسطة البطاقة',
    description: 'ادخل معلومات بطاقتك لإتمام عملية الشراء.',
    icon: '💳',
  },
  {
    id: 'bank',
    label: 'تحويل بنكي',
    description: 'يمكنك تحويل المبلغ إلى حسابنا البنكي.',
    icon: '🏦',
  },
];

export default function PayPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const name = searchParams.get('name');
  const phone = searchParams.get('phone');
  const address = searchParams.get('address');
  const email = searchParams.get('email');
  const [selectedMethod, setSelectedMethod] = useState('');
  const [orderData, setOrderData] = useState(null);

  const selectedPayment = paymentMethods.find((m) => m.id === selectedMethod);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("orderData"));
    setOrderData(data);
  }, []);

  const handleChangeThe = () => {
    const query = new URLSearchParams({ name, phone, address, email }).toString();
    router.push(`/cart/address/Pay/finish?${query}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">الشهيرة</h1>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-6 flex items-center space-x-8">
          <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-sm">1</div>
          <div className="w-16 h-px bg-gray-300"></div>
          <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-sm">2</div>
          <div className="w-16 h-px bg-gray-300"></div>
          <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
          <div className="w-16 h-px bg-gray-300"></div>
          <div className="w-8 h-8 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center text-sm">4</div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-lg font-semibold mb-4">بيانات الشحن</h2>
          <p><strong>الاسم:</strong> {name}</p>
          <p><strong>الهاتف:</strong> {phone}</p>
          <p><strong>العنوان:</strong> {address}</p>
          <p><strong>البريد الإلكتروني:</strong> {email}</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <label className="block mb-2 font-medium">طريقة الدفع:</label>
          <select
            value={selectedMethod}
            onChange={(e) => setSelectedMethod(e.target.value)}
            className="w-full p-3 border rounded-lg mb-4"
          >
            <option value="">-- اختر طريقة الدفع --</option>
            {paymentMethods.map((method) => (
              <option key={method.id} value={method.id}>
                {method.label}
              </option>
            ))}
          </select>

          {selectedPayment && (
            <div className="bg-gray-50 p-4 rounded-lg text-right">
              <div className="text-3xl mb-2">{selectedPayment.icon}</div>
              <h3 className="text-lg font-bold mb-2">{selectedPayment.label}</h3>
              <p>{selectedPayment.description}</p>
            </div>
          )}

          <button
            onClick={handleChangeThe}
            className="mt-6 w-full bg-black text-white py-3 rounded-lg hover:bg-black/80" style={{cursor:"pointer"}}
          >
            تأكيد الدفع
          </button>
        </div>
      </div>

      {/* عرض الطلب */}
      {orderData && (
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h3 className="text-xl font-semibold mb-4">ملخص الطلب</h3>
          <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
            {orderData.items.map((item, index) => (
              <div key={index} className="flex flex-col sm:flex-row gap-4 border p-4 rounded-lg">
                <Image
                width={144}
                height={144}
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg border"
                />
                <div className="flex-1 text-right">
                  <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                  <p className="text-sm text-gray-600">رقم المنتج: {item.productCode}</p>
                  <p className="text-sm text-gray-600">اللون: {item.color}</p>
                  <p className="text-sm text-gray-600">السعر: {item.price.toLocaleString()} IQD</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-gray-600">الكمية: {item.quantity}</span>
                    <span className="font-semibold">{item.totalPrice.toLocaleString()} IQD</span>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between font-bold border-t pt-4 text-lg">
              <span>الإجمالي:</span>
              <span>{orderData.total.toLocaleString()} IQD</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}