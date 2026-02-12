const body = document.querySelector('.body'),
    btn = document.querySelector(".btn");

btn.addEventListener("click",
    () => {
        body.classList.toggle("dark")
        if (btn.innerHTML == "LIGHT") {
            btn.innerHTML = "DARK"
        }
        else if (btn.innerHTML == "DARK") {
            btn.innerHTML = "LIGHT"
        }
    })



const eng = document.querySelector(".eng"),
    ru = document.querySelector(".ru"),
    header__left__logo = document.querySelector(".header__left__logo"),
    crads_card_text = document.querySelector(".crads-card-text"),
    crads_card_text1 = document.querySelector(".crads-card-text1"),
    crads_card_text2 = document.querySelector(".crads-card-text2"),
    header__left_link = document.querySelector(".header__left-link"),
    card__top__h4 = document.querySelector(".card__top__h4"),
    card__top__h41 = document.querySelector(".card__top__h41"),
    card__top__h42 = document.querySelector(".card__top__h42"),
    card__top__h43 = document.querySelector(".card__top__h43"),
    card__text = document.querySelector(".card__text"),
    card__text1 = document.querySelector(".card__text1"),
    card__text2 = document.querySelector(".card__text2"),
    card__text3 = document.querySelector(".card__text3"),
    furniture__logo = document.querySelector(".furniture__logo"),
    fur_h4 = document.querySelector(".fur-h4"),
    fur_h41 = document.querySelector(".fur-h41"),
    fur_h42 = document.querySelector(".fur-h42"),
    fur_h43 = document.querySelector(".fur-h43"),
    fur_h44 = document.querySelector(".fur-h44"),
    fur_h45 = document.querySelector(".fur-h45"),
    fur_link1 = document.querySelector(".fur-link1"),
    fur_link2 = document.querySelector(".fur-link2"),
    fur_link3 = document.querySelector(".fur-link3"),
    fur_link4 = document.querySelector(".fur-link4"),
    fur_link5 = document.querySelector(".fur-link5"),
    fur_link6 = document.querySelector(".fur-link6"),
    fur_text1 = document.querySelector(".fur-text1"),
    fur_text2 = document.querySelector(".fur-text2"),
    fur_text3 = document.querySelector(".fur-text3"),
    fur_text4 = document.querySelector(".fur-text4"),
    fur_text5 = document.querySelector(".fur-text5"),
    fur_text6 = document.querySelector(".fur-text6"),
    infos__logo = document.querySelector(".infos__logo"),
    infos__bottom__card_text1 = document.querySelector(".infos__bottom__card-text1"),
    infos__bottom__card_text2 = document.querySelector(".infos__bottom__card-text2"),
    infos__bottom__card_text3 = document.querySelector(".infos__bottom__card-text3"),
    footer__h31 = document.querySelector(".footer__h31"),
    footer__h32 = document.querySelector(".footer__h32"),
    footer__h33 = document.querySelector(".footer__h33"),
    footer__h34 = document.querySelector(".footer__h34"),
    footer__h35 = document.querySelector(".footer__h35"),
    footer__h4 = document.querySelector(".footer__h4"),
    footer__h41 = document.querySelector(".footer__h41");

ru.addEventListener("click", () => {
    eng.classList.remove("active")
    ru.classList.add("active")
    header__left__logo.innerHTML = "Mattress Factory’dan eng yaxshi taklif narxini hozir hisoblang"
    crads_card_text.innerHTML = "To'shak yoki yotoq narxini hisoblash"
    crads_card_text1.innerHTML = "Zavodning eng yaxshi mahsulotlari katalogi"
    crads_card_text2.innerHTML = "Yetakchi mutaxassislarimiz bilan maslahatlashuv"
    header__left_link.innerHTML = "HISOPLASH"
    card__top__h4.innerHTML = "18 oylik kafolat"
    card__top__h41.innerHTML = "Yetkazib berish bepul"
    card__top__h42.innerHTML = "Ishlab chiqaruvFАchining narxlari"
    card__top__h43.innerHTML = "Menejer bilan maslahatlashuv"
    card__text.innerHTML = "Biz mahsulotlarimizga rasmiy kafolat beramiz. Barcha materiallarimiz sertifikatlangan va sifat sertifikatlariga ega."
    card__text.innerHTML = "Biz mahsulotlarimizga rasmiy kafolat beramiz. Barcha materiallarimiz sertifikatlangan va sifat sertifikatlariga ega."
    card__text1.innerHTML = "Biz mahsulotlarimizga rasmiy kafolat beramiz. Barcha materiallarimiz sertifikatlangan va sifat sertifikatlariga ega."
    card__text2.innerHTML = "Biz mahsulotlarimizga rasmiy kafolat beramiz. Barcha materiallarimiz sertifikatlangan va sifat sertifikatlariga ega."
    card__text3.innerHTML = "Biz mahsulotlarimizga rasmiy kafolat beramiz. Barcha materiallarimiz sertifikatlangan va sifat sertifikatlariga ega."
    furniture__logo.innerHTML = "Mahsulotlarimiz katalogi"
    fur_h4.innerHTML = "Divan"
    fur_h41.innerHTML = "Modulli yotoq"
    fur_h42.innerHTML = "3D tikuv"
    fur_h43.innerHTML = "Bonnell prujinali matrasi"
    fur_h44.innerHTML = "Mustaqil buloqlar bloki bo'lgan matras"
    fur_h45.innerHTML = "Shakllangan boshcha"
    fur_link1.innerHTML = "katalogga o'ting"
    fur_link2.innerHTML = "katalogga o'ting"
    fur_link3.innerHTML = "katalogga o'ting"
    fur_link4.innerHTML = "katalogga o'ting"
    fur_link5.innerHTML = "katalogga o'ting"
    fur_link6.innerHTML = "katalogga o'ting"
    fur_text1.innerHTML = "Narxi 38 000 rupiyadan boshlanadi"
    fur_text2.innerHTML = "Narxi 40 000 rupiyadan boshlanadi"
    fur_text3.innerHTML = "Narxi 25 000 rupiyadan boshlanadi"
    fur_text4.innerHTML = "Narxi 17 000 rupiyadan boshlanadi"
    fur_text5.innerHTML = "Narxi 18 000 rupiyadan boshlanadi"
    fur_text6.innerHTML = "Narxi 34 000 rupiyadan boshlanadi"
    infos__logo.innerHTML = "Nima uchun mijozlarning 98% dan ortig'i yana Mattress Worldga qaytib, kompaniyani do'stlariga tavsiya qilishadi?"
    infos__bottom__card_text1.innerHTML = "Biz 2001-yildan beri faoliyat yuritib kelmoqdamiz. Bizning obro'imiz benuqson — biz bepul maslahatlar, chegirmalar, mahsulot tanlashda yordam va uzoq muddatli mijozlarga xizmat ko'rsatishni taklif etamiz va biz har doim chegirmalar taklif qilishga tayyormiz.."
    infos__bottom__card_text2.innerHTML = "Men uzoq muddatli hamkorlikka intilayapman. Men mening yangi mijozimman - tug'ilgan kunlar (va 3 kun oldin va keyin), yoshligim (to'y kunidan boshlab 6 oy davomida) va nafaqaxo'rlar uchun 5% chegirma taklif qilaman.."
    infos__bottom__card_text3.innerHTML = "Dizaynerlik yumshoq mebellari sotiladi. Bizning katalogimizda buyurtma berishga tayyor 30 dan ortiq krovat va divanlar mavjud. Jamoamiz har kuni tanlovimizni kengaytirib, mahsulotlar qatorini kengaytiradi."
    footer__h31.innerHTML = "Mir Matraslar Fabrikasi – biz sizning sog'lom va mustahkam uyqungizga g'amxo'rlik qilamiz."
    footer__h32.innerHTML = "Penza T.C. 'Metrocity'"
    footer__h33.innerHTML = "Karpinskiy ko'chasi, 39-bino"
    footer__h34.innerHTML = "2-qavat, 18-ofis"
    footer__h35.innerHTML = "tel: +7 (915) 253-55-77"
    footer__h31.style = "width:300px;"
    footer__h4.innerHTML = "MANZIL "
    footer__h41.innerHTML = "ALOQALAR "
})
eng.addEventListener("click", () => {
    eng.classList.add("active")
    ru.classList.remove("active")
    header__left__logo.innerHTML = "Рассчитайте стоимость самого выгодного предложения от фабрики «Матрацев» прямо сейчас"
    crads_card_text.innerHTML = "Расчет стоимости матраца или кровати"
    crads_card_text1.innerHTML = "Каталог лучших изделий фабрики"
    crads_card_text2.innerHTML = "Консультацию наших ведущих специалистов"
    header__left_link.innerHTML = "РАССЧИТАТЬ "
    card__top__h4.innerHTML = " Гарантия 18 месяцев"
    card__top__h41.innerHTML = "Бесплатная доставка"
    card__top__h42.innerHTML = "Цены от производителя"
    card__top__h43.innerHTML = "Консультация менеджера"
    card__text.innerHTML = "Мы даем официальную гарантию на свою продукцию. Все наши материалы сертифицированы и имеют сертификаты качества."
    card__text.innerHTML = "Мы даем официальную гарантию на свою продукцию. Все наши материалы сертифицированы и имеют сертификаты качества."
    card__text1.innerHTML = "Мы даем официальную гарантию на свою продукцию. Все наши материалы сертифицированы и имеют сертификаты качества."
    card__text2.innerHTML = "Мы даем официальную гарантию на свою продукцию. Все наши материалы сертифицированы и имеют сертификаты качества."
    card__text3.innerHTML = "Мы даем официальную гарантию на свою продукцию. Все наши материалы сертифицированы и имеют сертификаты качества."
    furniture__logo.innerHTML = "Каталог наших изделий"
    fur_h4.innerHTML = "диван"
    fur_h41.innerHTML = "Модульная кровать"
    fur_h42.innerHTML = "3D стежка"
    fur_h43.innerHTML = "Матрац с пружинным блоком Боннель"
    fur_h44.innerHTML = "Матрац с блоком независимых пружин "
    fur_h45.innerHTML = "Фигурное изголовье"
    fur_link1.innerHTML = "перейти в каталог"
    fur_link2.innerHTML = "перейти в каталог"
    fur_link3.innerHTML = "перейти в каталог"
    fur_link4.innerHTML = "перейти в каталог"
    fur_link5.innerHTML = "перейти в каталог"
    fur_link6.innerHTML = "перейти в каталог"
    fur_text1.innerHTML = "Цена от 38.000₽"
    fur_text2.innerHTML = "Цена от 40.000₽"
    fur_text3.innerHTML = "Цена от 25.000₽"
    fur_text4.innerHTML = "Цена от 17.000₽"
    fur_text5.innerHTML = "Цена от 18.000₽"
    fur_text6.innerHTML = "Цена от 34.000₽"
    infos__logo.innerHTML = "Почему более 98% клиентов возвращаются в “Мир матрацев” повторно и рекомендуют компанию друзьям?"
    infos__bottom__card_text1.innerHTML = "Работаем с 2001 года.Имеем безупречную репутацию – бесплатно скидки консультируем, помогаем с выбором илидолгосрочного v клиентам проектированием изделий, всегда скидки находимся на связи."
    infos__bottom__card_text2.innerHTML = "Работаем для долгосрочного сотрудничества. Идем навстречу клиентам – предлагаем скидки в 5% на день рождение (и за 3 дня до и после него), молодоженам (в течение 6 месяцев со дня свадьбы), пенсионерам. "
    infos__bottom__card_text3.innerHTML = "Продажа дизайнерской мягкой мебели.В каталоге фабрики представлено более 30 кроватей и диванов, готовых для заказа. Ежедневно наши сотрудники пополняют ассортимент – расширяют линейку моделей."
    footer__h31.innerHTML = "Фабрика Мир матрацев – позаботимся о вашем здоровом и крепком сне."
    footer__h32.innerHTML = "г. Пенза Т.Ц «Метросити» "
    footer__h33.innerHTML = "ул. Карпинского, д. 39 "
    footer__h34.innerHTML = "этаж 2, кабинет 18 "
    footer__h35.innerHTML = "тел: +7 (915) 253-55-77"
    footer__h31.style = "width:300px;"
    footer__h4.innerHTML = " АДРЕС"
    footer__h41.innerHTML = "контакты "
})