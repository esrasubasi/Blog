const express = require("express");
const router = express.Router();

let data = [
    {
        postTitle: "Yavaşla - Kemal Sayar  ",
        postSubtitle: "Kitap Değerlendirmesi",
        text: "Kemal Sayar’ın “Yavaşla” adlı kitabı, modern yaşamın hızına karşı bir manifesto niteliğindedir. Sayar, hızlı yaşam tarzının getirdiği stres, kaygı ve tatminsizlik üzerine derinlemesine bir analiz yaparak okuyuculara daha dingin ve anlamlı bir yaşamın kapılarını aralamayı amaçlamaktadır. Kitap, bireysel huzurun ve toplumsal refahın, modern dünyanın dayattığı hızın tersine hareket ederek, daha yavaş ve bilinçli bir yaşam tarzıyla mümkün olabileceğini savunur. Sayar, kitabında modern yaşamın yoğun temposunun insan psikolojisi üzerindeki olumsuz etkilerini gözler önüne seriyor. Yoğun iş temposu, dijital dünyanın sürekli bağlantıda olma zorunluluğu ve hız kültürü, bireylerin ruh sağlığını olumsuz yönde etkileyen başlıca faktörler olarak ele alınmakta. Bu bağlamda Sayar, yavaşlamanın sadece bireysel bir tercih değil, toplumsal bir ihtiyaç olduğunu vurguluyor. Özellikle teknoloji çağının getirdiği aşırı uyarılma ve dikkat dağınıklığı, insanların iç huzurunu ve anlam arayışını engelliyor.Kitap, yavaşlamanın ve bilinçli yaşamanın pratik yollarını da sunuyor. Sayar, mindfulness (bilinçli farkındalık) ve meditasyon gibi tekniklerle, bireylerin iç dünyalarına dönerek huzuru bulabileceklerini savunuyor. Ayrıca, doğayla iç içe olmanın, sosyal ilişkileri güçlendirmenin ve anı yaşamanın önemine dikkat çekiyor. Sayar, anı yaşamanın ve hayatın küçük anlarının tadını çıkarmanın, hız kültürüne karşı bir direniş biçimi olduğunu belirtiyor.“Yavaşla”, aynı zamanda toplumsal eleştiriler de barındırıyor. Modern dünyanın dayattığı üretim ve tüketim hızının, doğal kaynakların tükenmesine ve çevresel sorunlara yol açtığını dile getiriyor. Sayar, sürdürülebilir bir yaşam tarzının benimsenmesi gerektiğini ve bunun için toplumsal bir bilinçlenmenin şart olduğunu ifade ediyor. Kemal Sayar’ın “Yavaşla” adlı kitabı, hem bireysel hem de toplumsal düzeyde bir farkındalık yaratma çabası güdüyor. Hızla akıp giden zamanın içinde kaybolmak yerine, yavaşlayarak anın tadını çıkarmanın ve daha anlamlı bir yaşam sürmenin yollarını arayanlar için değerli bir rehber niteliğinde. Bu kitap, modern dünyanın karmaşası içinde huzur arayan herkes için okunması gereken önemli bir eser.",
    }
];

router.get("/", (req, res) => {
    res.render("home", { data: data, visitorCount: res.locals.visitorCount, onlineUsers: res.locals.onlineUsers });
});

router.get("/about", (req, res) => {
    res.render("about");
});

router.get("/contact", (req, res) => {
    res.render("contact");
});

module.exports = router;
