import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gizlilik Politikası | Mehmet Gülhan",
  description: "BütçeAilem uygulaması gizlilik politikası",
}

export default function PrivacyPolicy() {
  return (
    <main className="bg-slate-950 min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-slate-900/50 backdrop-blur-sm p-8 rounded-lg border border-slate-800">
          <h1 className="text-3xl font-bold text-white mb-6">Gizlilik Politikası</h1>

          <div className="prose prose-invert max-w-none">
            <p>
              BütçeAilem uygulamasını kullanarak verilerinizin işlenmesini kabul etmiş olursunuz. Güvenliğiniz bizim
              için önemlidir. Paylaştığınız tüm kişisel veriler, yasal mevzuata ve gizlilik prensiplerine uygun şekilde
              korunur.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">Veri Sorumlusu</h2>
            <p>
              Ben, Mehmet, veri sorumlusu olarak, bu gizlilik ve kişisel verilerin korunması politikası ile uygulama
              kapsamında hangi kişisel verilerinizin hangi amaçlarla işleneceği, işlenen verilerin kimlerle ve hangi
              sebeplerle paylaşılabileceği, veri işleme yöntemimiz ve hukuki sebepleri ile; işlenen verilerinize ilişkin
              haklarınızın neler olduğu hususunda siz kullanıcılarımızı aydınlatmayı amaçlıyorum.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">Toplanan ve Veritabanında Saklanan Kişisel Veriler</h2>
            <p>
              BütçeAilem uygulaması aşağıdaki kişisel verilerinizi toplar ve güvenli bir şekilde veritabanında saklar:
            </p>
            <ul className="list-disc pl-6 mt-2 mb-4">
              <li>Ad ve soyad</li>
              <li>Telefon numarası</li>
              <li>Destek mesajları (yardım ve destek formu üzerinden iletilen mesajlar)</li>
              <li>Finansal işlemleriniz (gelir, gider, kategori, tutar, açıklama, tarih vb.)</li>
              <li>Uygulama kullanım verileri (oturum, tema tercihi, dil tercihi vb.)</li>
              <li>Cihaz bilgileri ve teknik veriler (sadece uygulamanın çalışması için gerekli olanlar)</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-3">Verilerin İşlenme Amaçları</h2>
            <p>
              Kişisel verileriniz, uygulamanın temel işlevlerini yerine getirmek, finansal kayıtlarınızı tutmak, destek
              taleplerinizi yanıtlamak, uygulama deneyimini iyileştirmek, yasal yükümlülükleri yerine getirmek ve
              güvenliği sağlamak amacıyla işlenir. Verileriniz, bu amaçlar dışında kullanılmaz.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">Verilerin Saklanması ve Korunması</h2>
            <p>
              Tüm verileriniz güvenli sunucularda ve Supabase altyapısında saklanır. Verilere yalnızca yetkili kişiler
              erişebilir. Verileriniz, yalnızca gerekli olduğu süre boyunca saklanır ve yasal zorunluluklar dışında
              silinir veya anonimleştirilir.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">Verilerin Aktarılması</h2>
            <p>
              Kişisel verileriniz, yasal zorunluluklar haricinde, açık rızanız olmadan üçüncü kişilerle paylaşılmaz.
              Ancak hizmet sağlayıcılarımız, iş ortaklarımız ve yasal merciler ile, hizmetin sağlanması ve yasal
              yükümlülüklerin yerine getirilmesi amaçlarıyla gerekli olduğu ölçüde paylaşılabilir.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">Kullanılan Servisler ve Çerezler</h2>
            <p>
              Uygulama, kullanıcı deneyimini iyileştirmek ve bildirim göndermek için bazı üçüncü parti servisler (ör.
              Firebase Cloud Messaging) ve çerez benzeri teknolojiler kullanabilir. Bu servisler, uygulama kullanımına
              dair anonim veriler toplayabilir.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">Yasal Haklarınız (KVKK ve GDPR Kapsamında)</h2>
            <p>
              6698 sayılı KVKK ve Avrupa Birliği Genel Veri Koruma Tüzüğü (GDPR) kapsamında, aşağıdaki haklara
              sahipsiniz:
            </p>
            <ul className="list-disc pl-6 mt-2 mb-4">
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme</li>
              <li>Kişisel verileriniz işlenmişse buna ilişkin bilgi talep etme</li>
              <li>Kişisel verilerin işlenme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme</li>
              <li>Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme</li>
              <li>Kişisel verilerin eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme</li>
              <li>Kişisel verilerin silinmesini veya yok edilmesini isteme</li>
              <li>
                İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle kişinin kendisi
                aleyhine bir sonucun ortaya çıkmasına itiraz etme
              </li>
              <li>
                Kişisel verilerin kanuna aykırı olarak işlenmesi sebebiyle zarara uğraması hâlinde zararın giderilmesini
                talep etme
              </li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-3">Veri Silme ve Düzeltme Talepleri</h2>
            <p>
              Kişisel verilerinizin silinmesini, düzeltilmesini veya anonimleştirilmesini talep edebilirsiniz. Bu tür
              talepler için uygulama içinden veya aşağıdaki iletişim adresinden başvuru yapabilirsiniz.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">İletişim</h2>
            <p>
              Kişisel verilerinizle ilgili haklarınızı kullanmak veya Gizlilik Politikası hakkında daha fazla bilgi
              almak için mehmetirem305@gmail.com adresinden bizimle iletişime geçebilirsiniz.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-3">Onay ve Yürürlük</h2>
            <p>
              BütçeAilem uygulamasını kullanmaya devam ettiğiniz takdirde, bu Gizlilik Politikası'nı kabul etmiş
              sayılırsınız. Politika, 1 Mayıs 2025 tarihinde yürürlüğe girmiş olup, gerektiğinde güncellenir.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
