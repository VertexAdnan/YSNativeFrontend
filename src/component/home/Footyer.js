import React, { useState } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
  ScrollView,
  Linking,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

const Footyer = ({ visible }) => {
  const [secret, setSecret] = useState(false);
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* {visible && (
          <View>
            <Text style={styles.headertext}>En Çok Arananlar</Text>
            <View style={styles.buttonGroup}>
              <TouchableOpacity style={styles.button}>
                <Text>Boya</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}>
                <Text>Bisiklet</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}>
                <Text>Matkap</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}>
                <Text>Halı</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}>
                <Text>Koltuk</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}>
                <Text>Havuz</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}>
                <Text>Kedi Maması</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}>
                <Text>Çadır</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}>
                <Text>Aplik</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button}>
                <Text>Bitki</Text>
              </TouchableOpacity>
            </View>
          </View>
        )} */}

        <View style={styles.infoContainer}>
          <Text style={styles.infoHedaertext}>
            Yapı Sektörü'nün ilk ve En Büyük Pazaryeri!
          </Text>
          <Text style={{ color: "#333333", fontSize: 14 }}>
            Yapı Sepeti; sektöründe bir ilk olan pazaryeri platformudur. Kısa
            sürede yakaladığı başarı sayesinde Türkiye’nin farklı noktalarından
            birçok iş ortağıyla olan çalışmalarını dinamik ve güvende
            tutmaktadır. Dijitalleşen dünyanın gerekliliklerine uygun bir
            şekilde çalışmalarına yön vererek müşterilerine; kolay ulaşım, hızlı
            teslimat ve güvenli bir hizmet sunmaktadır.
          </Text>
          {!secret && (
            <TouchableOpacity onPress={() => setSecret(true)}>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                ...Devamını Göster
              </Text>
            </TouchableOpacity>
          )}
          {secret && (
            <View>
              <Text style={styles.infoHedaertext}>
                Yapı Malzemelerinemi İhtiyacınız Var?
              </Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Yaşam alanlarınızın görünümünü kendi tarzınıza uygun olarak
                tasarlarken kullandığınız araç ve gereçler yapı malzemeleri adı
                altında toplanır. Yapı malzemeleri, iç ve dış dizaynın yanı sıra
                ev ve iş yerlerinin bina yapısını onarmak ve güçlendirmek için
                tercih edilen ürünleri kapsar. Dekorasyon ve tasarım anlamında
                yaşam alanını güçlendirmek için gereksinim duyduğunuz tüm
                ürünlere yapı malzemeleri kategorisi altında bulabilirsiniz.
                Sıhhi tesisat, sayaçlar, iç cephe boyaları, yalıtım boyaları,
                fayans, pvc zemin kaplamaları, eviyeler, duş setleri, dekoratif
                sıvılar, kapı aksesuarları gibi ihtiyacınız olan tüm ürünlere
                tek tıkla kolayca ulaşabilirsiniz.
              </Text>

              <Text style={styles.infoHedaertext}>
                Ev Dekorasyonunuzu Modern Hale Getirin
              </Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Tasarıma önem verenlerin ev dekore ederken kullandığı modern ve
                çağdaş ürünler arasında züccaciye ve ev tekstil ürünleri de
                bulunur. Tercih edilen bu ürünler, hem evinizin hem de sizin
                enerjinizi yükseltmesi açısından oldukça önemlidir. Bu kategori
                altında, mutfakta vakit geçirmeyi sevenlerin tercih edebileceği
                dekoratif araç gereçler bulunur. Bu ürünlerin yanı sıra ev ve iş
                yerlerinizdeki mobilyalarınızla kombin oluşturabileceğiniz
                tekstil ürünleri ve çeşitli ev dekorasyon ürünleri bu kategori
                altında yer alır. Duvarlarınızla uyum sağlayan modern
                tasarımlara sahip duvar saatleri, salonunuza ya da ofisinize
                canlılık katacak olan bitkileri ve çiçek çeşitlerini ev yaşam
                kategorisinde bulabilirsiniz. Özel yaşam ve çalışma alanlarınızı
                dekore etmeden önce bu kategorimizi incelemeyi unutmayın.
              </Text>
              <Text style={styles.infoHedaertext}>
                Bilgisayar ve Mutfak Teknolojisi Bir Arada
              </Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Teknoloji denildiğinde akla ilk gelen bilgisayar ve bilgisayar
                parçalarıdır. Oyuncu ve ofis bilgisayarlarının yanında çeşitli
                bilgisayar çevresi ürünlerine elektronik beyaz eşya
                kategorisinden ulaşabilirsiniz. Mutfağınızın ihtiyacı olan
                buzdolabı, ankastre setleri, çamaşır ve bulaşık makineleri gibi
                beyaz eşyaları; güvenlik amaçlı kullanılan kameraları da
                elektrik beyaz eşya kategorisi altında bulabilirsiniz. Modern
                görünüme sahip ve aynı zamanda son teknoloji ile üretilen beyaz
                eşyalara, elektronik beyaz eşya kategorisinden ulaşabilirsiniz.
                Dilediğiniz tüm küçük ev aletleri de bu alanda yer alır.
                Ofislerde sıklıkla kullanılan projeksiyon, akıllı tahta ve
                santral sistemlerini de bu kategori içerisinde kolaylıkla
                bulabilirsiniz.
              </Text>
              <Text style={styles.infoHedaertext}>
                Kışın Sıcak, Yazın Soğuk Sistemler
              </Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Isıtma soğutma sistemleri ve havalandırma sistemleri, günlük
                hayatta tüm ev ve iş yerlerinde sıklıkla kullanılan ürünlerdir.
                Kış aylarını sıcak geçirmenizi sağlayan; kalorifer peteği,
                şömine ve kombi gibi ısıtıcı ürünlerinin yanı sıra yazı serin
                geçirebileceğiniz; klima, vantilatör ve farklı alanlarda
                kullanabileceğiniz portatif soğutucuları bu kategoride çeşitli
                fırsatlarla bulabilirsiniz. Endüstriyel alanlar için uygun
                olarak üretilen ısıtıcılar ve kontrol panellerine ısıtma soğutma
                kategorisinde inceleyebilirsiniz.
              </Text>
              <Text style={styles.infoHedaertext}>
                Yapı Sepetinde Sessiz ve Karanlıkta Kalma
              </Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Kullanılan aydınlatma sistemi, ister dışarıda ister içeride
                olsun tarzınızı her alanda ortaya çıkarır. Lambaderler, masa
                lambası, aplikler gibi aydınlatmalar doğru bir şekilde
                kullanıldığında ışıktan alacağınız verim de artar. İç mekanlarda
                sıkça tercih edilen floresan lamba, fotoselli aydınlatma ve
                modern bir görünüme sahip avize ve sarkıtlar bu kategori altında
                bulunur. Bahçe gibi dış mekân aydınlatmaları, dışarıda
                geçireceğiniz zamanı verimli hale getirebilmek için
                kullanabilirsiniz. Bu alanda, aydınlatmanın yanı sıra; fiş, akım
                korumalı priz, diyafonlar, yaz günlerinde sizi sivrisinek ve
                diğer uçucu böceklerden koruyan elektrikli sineklikler de
                bulunur. Güneş panelleri, aküler gibi birçok elektronik ürüne
                elektronik beyaz eşya kategorisinden ulaşabilir ve bütçenize
                uygun bir şekilde değerlendirebilirsiniz.
              </Text>
              <Text style={styles.infoHedaertext}>
                Evinizin İhtiyacı Olan Tüm Mobilyalar
              </Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Mobilya seçimi yaparken, odalarınızın ve ofislerinizin kullanım
                ve hareket alanını göz önünde bulundurabilirsiniz. Tüm halı ve
                koltuk takımı gibi mobilya ürünlerin biçim ve şekillerini,
                tasarım amacıyla tercih edebilirsiniz. Mobilya ve halılarınızı,
                tarzınıza uygun ve doğru bir biçimde seçim yapabilmeniz için
                mobilya halı kategorimizi inceleyebilirsiniz. Mobilya seçerken
                duvar, perde ve halı modelinize uygunluğunu göz önünde
                bulundurarak tercih edebilirsiniz. Mobilyalarınızın konforu
                kadar yaşayacağınız deneyim de önemlidir. Tüm yaşam alanlarınız
                için farklı tasarımlarla karşınıza çıkan; dolap, yemek ve yatak
                odası takımı ve mutfak mobilyalarının gibi çocuğunuzun da
                konforu için tasarlanan çocuk ve genç odalarını bu kategori
                içerisinde inceleyebilirsiniz. Bu kategori altında yatak ve
                bazanızın ihtiyacı olan soft sünger ve yatak başlıklarını da
                kolayca bulabilirsiniz. Ayrıca ev dekorasyonunuzu tamamlayıcı
                minimal tasarımlı ürünlerini de bu alanda ayrıntı bir şekilde
                inceleyerek, değerlendirebilirsiniz.
              </Text>
              <Text style={styles.infoHedaertext}>Hırdavat ve Nalburiye</Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Evinizin, işyerinizin bakım ve onarımı sırasında kendi stilinizi
                dekorasyona yansıtmanızda yardımcı olan boya makineleri, matkap
                gibi elektrikli el aletleri, mobilyalarınız için kulplar,
                çekmece rayları, aracınızda kullanabileceğiniz şarj cihazları
                gibi günlük işlerinizi ve günlük yaşamınızı kolaylaştıracak
                ürünlere aynı anda hızlı bir şekilde hırdavat nalburiye
                kategorisinden ulaşabilirsiniz. Hırdavat nalburiye ürünleriyle
                ev ve iş yerlerinizi ferahlatırken, modern bir görünüme
                kavuşturabilirsiniz. Aynı zamanda daha önce deneyimlemediğiniz
                size ait özel köşeler yaratabilirsiniz. Profesyonel bir şekilde
                bakım ve onarım yapan müşterilerin sıkça tercih ettiği kaynak
                makineleri, boru kesim makineleri gibi elektrikli el aletlerinin
                yanı sıra iş güvenliği sağlayan; dizlik, yelek, çizme ve
                ayakkabılar gibi koruyucu malzemelere bu alandan
                ulaşabilirsiniz. İhtiyaçlarınıza göre farklı nalburiye ve
                hırdavat ürünlerini detaylı bir şekilde keşfedebilirsiniz.
              </Text>
              <Text style={styles.infoHedaertext}>
                Bahçenizi Konforla Buluşturun
              </Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Bahçenizi, güzelleştirmek ve daha estetik bir hale getirebilmek
                için bahçe mobilyaları ve bahçe el aletlerini kullanabilirsiniz.
                Bahçenizde sizi yoğun güneş ışığından koruyan tentelerden de
                faydalanabilirsiniz. Olumlu hava koşullarında sıkça vakit
                geçirilen bahçelerin hoş bir görünüme sahip olabilmesi için fide
                ve çiçeklerle düzenleyebilmeniz için bu bölümde ihtiyacınız olan
                tüm bahçe malzemelerine ulaşabilirsiniz. Bahçe mobilyalarının
                yanı sıra mangal ve barbekü aksesuarlarını da bu alanda
                bulabilirsiniz. Sevimli dostlarınızın ihtiyacı olan mama, su
                kabı ve oyuncakların bahçe pet shop kategorisinde bulabilir ve
                detaylı bir şekilde inceleyebilirsiniz.
              </Text>
              <Text style={styles.infoHedaertext}>
                Spor ve Kamp Ürünleri Bir Arada
              </Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Kamp alanlarında karşılaşabileceğiniz olumsuz durumlara karşı;
                çadır bakımı ve onarımı, aydınlatma ürünleri, av malzemeleri
                gibi ürünlerin yanı sıra aynı zamanda bisiklet ve bisiklet
                parçalarını bu kategori altında inceleyebilirsiniz. Spor ve kamp
                yapmayı seven ya da ilk kez deneyimleyecek olanlara uygun
                ürünleri içeren heyecan verici bu bölümde yeni hobiler
                edinebilirsiniz. Bu hobiler arasında ruhunuzu ve bedeninizi
                zinde tutabileceğiniz yoga araç ve gereçlerini, yapay çim ve
                havuz için uygun olarak tasarlanan spor ürünlerini spor outdoor
                kategorisi altında keşfedebilirsiniz. Sıradan yaşamınızı
                aksiyona dönüştürebileceğiniz bu ürünlerle yaşam tarzınızın
                dışına çıkarak aksiyon dolu maceralara çıkabilirsiniz. Doğayla
                iç içe, enerji ve zindelik için kamp eşyalarını hemen keşfedin,
                fırsatları kaçırmayın!
              </Text>
              <Text style={styles.infoHedaertext}>Hemen Gir! Al Şimdi!</Text>
              <Text style={{ color: "#333333", fontSize: 14 }}>
                Yapı Sepeti, farklı pazaryeri platformlarına alternatif olarak
                karşınıza çıkmaktadır. Bu nedenle ev ve iş yerlerinizin bakım ve
                onarımı açısından ihtiyacı olan tüm ürünleri sizlere sunarken,
                kişisel olarak tercih edebileceğiniz spor ve hobi ürünlerini de
                göz önünde bulundurmaktadır. Birçok ürünü ve bu ürünleri tedarik
                eden Türkiye’nin birçok yerinden satıcı ortaklarını da bir araya
                getirir. Yapı Sepeti, siz değerli kullanıcılarımız için güvenli
                alışveriş deneyimi sunarken aynı zamanda müşteri memnuniyetiyle
                de ön plana çıkmayı hedeflemektedir. Yapı Sepeti’ ndeki ürün
                çeşitliliği ve güvenilir iş ortaklarıyla birlikte başarılı bir
                e- ticaret platformu olma yolunda emin adımlarla çalışmalarını
                planlamakta ve uygulamaktadır. Yapı malzemeleri ve birçok farklı
                ürün seçeneğiyle Yapı Sepeti her an, her koşulda
                hizmetinizdedir.
              </Text>
              <TouchableOpacity onPress={() => setSecret(false)}>
                <Text style={{ color: "#333333", fontSize: 14 }}>
                  Devamını Gizle
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
        <View style={styles.cizgi} />
        {/* <View style={styles.destekContainer}>
          <View style={styles.iconGroup}>
            <Image
              source={require("../../assets/icons/home/icons1.webp")}
              resizeMode="stretch"
              style={styles.icon}
              size={200}
            />
            <Text style={styles.icontext}>7/24 Canlı Destek</Text>
          </View>
          <View style={styles.iconGroup}>
            <Image
              source={require("../../assets/icons/home/icons2.webp")}
              resizeMode="stretch"
              style={styles.icon}
              size={200}
            />
            <Text style={styles.icontext}>Güvenli Ödeme</Text>
          </View>
          <View style={styles.iconGroup}>
            <Image
              source={require("../../assets/icons/home/icons3.webp")}
              resizeMode="stretch"
              style={styles.icon}
              size={200}
            />
            <Text style={styles.icontext}>Ödeme Koruma </Text>
            <Text style={styles.icontext2}>Sistemi</Text>
          </View>
          <View style={styles.iconGroup}>
            <Image
              source={require("../../assets/icons/home/icons5.webp")}
              resizeMode="stretch"
              style={styles.icon}
              size={200}
            />
            <Text style={styles.icontext}>Kolay İade</Text>
          </View>
        </View>
        <View style={styles.helpContainer}>
          <Text style={styles.infoHedaertext}>Yardıma mı ihtiyacın var ?</Text>
          <TouchableOpacity style={styles.canlibutton}>
            <Text>Canlı Merkezimizi arayın</Text>
          </TouchableOpacity>
          <View style={styles.veya}>
            <View style={styles.cizgi2} />
            <Text style={{ fontSize: 20, color: "darkgrey" }}>veya</Text>
            <View style={styles.cizgi2} />
          </View>
          <Text style={{ marginTop: 10 }}>Çağrı Merkezimizi Arayın</Text>
          <Text style={{ marginTop: 15, fontSize: 22, fontWeight: "bold" }}>
            0850 259 59 95
          </Text>
        </View> */}
        <View style={styles.populerContainer}>
          <Text style={styles.infoHedaertext}>Mağazalar</Text>
          <View style={styles.populerTextGroup}>
            <Text style={styles.populertext}>Mağaza Giriş</Text>
            <Text style={styles.populertext}>Yapı Sepeti'nde Satıcı Ol</Text>
          </View>
        </View>
        <View style={styles.populerContainer}>
          <Text style={styles.infoHedaertext}>Kampanyalar</Text>
          <View style={styles.populerTextGroup}>
            <Text style={styles.populertext}>Harca Kazan</Text>
            <Text style={styles.populertext}>Banka Kampanyaları</Text>
            <Text style={styles.populertext}>Ödeme Seçenekleri</Text>
          </View>
        </View>
        <View style={styles.populerContainer}>
          <Text style={styles.infoHedaertext}>Kurumsal</Text>
          <View style={styles.populerTextGroup}>
            <Text style={styles.populertext}>Yapı Sepeti Hakkında</Text>
            <Text style={styles.populertext}>Haberler</Text>
            <Text style={styles.populertext}>İletişim</Text>
          </View>
        </View>
        <View style={styles.populerContainer}>
          <Text style={styles.infoHedaertext}>Kurumsal</Text>
          <View style={styles.populerTextGroup}>
            <Text style={styles.populertext}>Yapı Sepeti Hakkında</Text>
            <Text style={styles.populertext}>Haberler</Text>
            <Text style={styles.populertext}>İletişim</Text>
          </View>
        </View>
        <View style={styles.populerContainer}>
          <Text style={styles.infoHedaertext}>Başlıca Kategoriler</Text>
          <View style={styles.populerTextGroup}>
            <Text style={styles.populertext}>
              Yapı Malzemeleri / Ev Yaşam / Mobilya / Ev Tekstili / Medikal /
              Müzik Aletleri / Kırtsiye / Endüstriyel Ürünler / Halı / Hediyelik
              Eşya / Züccaciye / Ev Gereçler / Temizlik Ürünleri / Kişisel Bakım
              / Ofis Mobilya / Isıtma Soğutma / Beyaz Eşya / Ofis Elektroniği /
              Tablet Telefon / Küçük Ev Aletleri / Güvenlik / Bilgisayar /
              Network / Aydınlatma / Elektirik Ürünleri / Hırdavat / İş
              Güvenliği / El Aletleri / Nalburiye / Oto Bakım / Ölçü Aletleri /
              Oto Yedek Parça / Motosiklet Yedek Parça / Bahçe Mobilya / Bahçe
              Tekstil / Bahçe Ürünleri / Petshop / Spor / Kamp / Outdoor Giyim /
              Bisiklet / Bisiklet Yedek Parça / Bisiklet Bakım
            </Text>
          </View>
        </View>
        <View style={styles.populerContainer}>
          <Text style={styles.infoHedaertext}>Politikalar</Text>
          <View style={styles.populerTextGroup}>
            <Text style={styles.populertext}>Çerez Politikası</Text>
            <Text style={styles.populertext}>Kvkk ve Gizlilik Politikası</Text>
            <Text style={styles.populertext}>Yasaklı Ürünler</Text>
            <Text style={styles.populertext}>Güvenli Ödeme</Text>
            <Text style={styles.populertext}>Sipariş Politikası</Text>
            <Text style={styles.populertext}>İade Politikası</Text>
            <Text style={styles.populertext}>Soru-Cevap Politikası</Text>
            <Text style={styles.populertext}>Değerlendirme Politikası</Text>
          </View>
        </View>
        <View style={styles.populerContainer}>
          <Text style={styles.infoHedaertext}>Sosyal Medya</Text>
          <View style={styles.populerTextGroup}>
            <View style={styles.sosyalicon}>
              <Image
                source={require("../../assets/icons/sosyal/facebookdark.png")}
                resizeMode="stretch"
                style={styles.sosyalicons}
              />
              <Text style={styles.icontext}>Facebook</Text>
            </View>
            <View style={styles.sosyalicon}>
              <Image
                source={require("../../assets/icons/sosyal/twittergrey.png")}
                resizeMode="stretch"
                style={styles.sosyalicons}
              />
              <Text style={styles.icontext}>Twitter</Text>
            </View>
            <View style={styles.sosyalicon}>
              <Image
                source={require("../../assets/icons/sosyal/pineterestgrey.png")}
                resizeMode="stretch"
                style={styles.sosyalicons}
              />
              <Text style={styles.icontext}>Pinterest</Text>
            </View>

            <View style={styles.sosyalicon}>
              <Image
                source={require("../../assets/icons/sosyal/linkedingrey.png")}
                resizeMode="stretch"
                style={styles.sosyalicons}
              />
              <Text style={styles.icontext}>Linkedin</Text>
            </View>
            <View style={styles.sosyalicon}>
              <Image
                source={require("../../assets/icons/sosyal/instagramgrey.png")}
                resizeMode="stretch"
                style={styles.sosyalicons}
              />
              <Text style={styles.icontext}>İnstagram</Text>
            </View>
            <View style={styles.sosyalicon}>
              <Image
                source={require("../../assets/icons/sosyal/tiktok.png")}
                resizeMode="stretch"
                style={styles.sosyalicons}
              />
              <Text style={styles.icontext}>TikTok</Text>
            </View>
            <View style={styles.sosyalicon}>
              <Image
                source={require("../../assets/icons/sosyal/youtubegrey.png")}
                resizeMode="stretch"
                style={styles.sosyalicons}
              />
              <Text style={styles.icontext}>Youtube</Text>
            </View>
          </View>
        </View>
        <View style={styles.helpContainer}>
          <Text style={styles.infoHedaertext}>Yardım ve Destek</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate("Ask")}
            style={styles.canlibutton}
          >
            <Text style={{ color: "#333333", fontSize: 14 }}>Bıdı'ya Sor?</Text>
          </TouchableOpacity>
          <View style={styles.veya}>
            <View style={styles.cizgi2} />
            <Text style={{ fontSize: 20, color: "darkgrey" }}>veya</Text>
            <View style={styles.cizgi2} />
          </View>
          <TouchableOpacity
            onPress={() => {
              Linking.openURL(`tel: 08502595995`);
            }}
          >
            <Text style={{ marginTop: 15, fontSize: 22, fontWeight: "bold" }}>
              0850 259 59 95
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.helpContainer}>
          <Text style={styles.infoHedaertext}>Mobil Uygulamalar</Text>
          <Text style={styles.icontext}>Alışveriş</Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              width: "100%",
              justifyContent: "center",
            }}
          >
            <Image
              source={require("../../assets/icons/sosyal/appstore.png")}
              resizeMode="stretch"
              style={{ width: 150, height: 50 }}
            />
            <Image
              source={require("../../assets/icons/sosyal/googleplay.png")}
              resizeMode="stretch"
              style={{ width: 170, height: 75 }}
            />
          </View>
          <Text style={styles.icontext}>Partner</Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              width: "100%",
              justifyContent: "center",
            }}
          >
            <Image
              source={require("../../assets/icons/sosyal/appstore.png")}
              resizeMode="stretch"
              style={{ width: 150, height: 50 }}
            />
            <Image
              source={require("../../assets/icons/sosyal/googleplay.png")}
              resizeMode="stretch"
              style={{ width: 170, height: 75 }}
            />
          </View>
        </View>
        <View style={styles.moneycard}>
          <Image
            source={require("../../assets/icons/sosyal/go.webp")}
            resizeMode="stretch"
            style={styles.isoicons}
          />
          <Image
            source={require("../../assets/icons/sosyal/etbis.webp")}
            resizeMode="stretch"
            style={styles.isoicons}
          />
          <Image
            source={require("../../assets/icons/sosyal/iso.webp")}
            resizeMode="stretch"
            style={styles.isoicons}
          />
        </View>
        <View style={styles.moneycard}>
          <ScrollView
            pagingEnabled={false}
            horizontal
            style={{ marginRight: 20 }}
            showsHorizontalScrollIndicator={false}
          >
            <Image
              source={require("../../assets/icons/maximum.png")}
              resizeMode="stretch"
              style={styles.maximum}
            />
            <Image
              source={require("../../assets/icons/yapikredi.png")}
              resizeMode="stretch"
              style={styles.yapikredi}
            />
            <Image
              source={require("../../assets/icons/paraf.png")}
              resizeMode="stretch"
              style={styles.bankicons}
            />
            <Image
              source={require("../../assets/icons/finasnbank.png")}
              resizeMode="stretch"
              style={styles.finansbank}
            />
            <Image
              source={require("../../assets/icons/axess.png")}
              resizeMode="stretch"
              style={styles.axess}
            />
          </ScrollView>
        </View>
        <View style={styles.moneycard}>
          <Text style={{ fontSize: 11, textAlign: "center", color: "#424242" }}>
            Türkiye’nin Mutlu Alışveriş Platformu © Copyright 2023 Yapı Sepeti
            Elektronik Ticaret ve Bilişim Hizmetleri A.Ş. Her Hakkı Saklıdır.
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    //  margin: 15,
  },
  headertext: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 20,
  },
  buttonGroup: {
    flexDirection: "row",
    width: "70%",
    marginLeft: 15,
    flexWrap: "wrap",
    marginBottom: 50,
  },
  button: {
    alignSelf: "center",
    marginTop: 5,
    borderWidth: 1,
    padding: 10,
    alignItems: "center",
    borderRadius: 15,
    borderColor: "darkgrey",
    marginRight: 8,
    height: 40,
  },
  infoContainer: {
    width: "85%",
    marginLeft: 15,
    marginBottom: 10,
  },
  infoHedaertext: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 10,
    marginTop: 10,
    color: "#333333",
  },
  cizgi: {
    borderBottomWidth: 1,
    borderColor: "darkgrey",
    margin: 20,
    width: "85%",
  },
  destekContainer: {
    flexDirection: "row",
    width: "90%",
    marginLeft: 10,
    flexWrap: "wrap",
    marginBottom: 30,

    alignItems: "center",
    justifyContent: "space-between",
  },
  iconGroup: {
    width: "50%",
    alignItems: "center",
    marginBottom: 25,
  },
  icon: {
    width: 80,
    height: 80,
  },
  icontext: {
    // marginTop: 10,
    fontWeight: "600",
    fontSize: 15,
    marginLeft: 5,
    color: "grey",
  },
  icontext2: {
    fontWeight: "bold",
    fontSize: 15,
  },
  helpContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },
  canlibutton: {
    alignSelf: "center",
    marginTop: 10,
    borderWidth: 1,
    padding: 10,
    alignItems: "center",
    borderRadius: 5,
    width: 150,
    borderColor: "grey",
  },
  veya: {
    flexDirection: "row",
    marginTop: 20,
  },
  cizgi2: {
    borderTopWidth: 1,
    borderColor: "darkgrey",
    width: 60,
    margin: 15,
  },
  populerContainer: {
    width: "85%",
    marginLeft: 15,
    marginBottom: 10,
  },
  populerTextGroup: {
    // flexDirection: "row",
    width: "100%",
    flexWrap: "wrap",
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "space-between",
    // backgroundColor:"yellow"
  },
  populertext: {
    width: "100%",
    marginBottom: 10,
    fontSize: 14,
    color: "#333333",
  },
  sosyalcontainer: {
    width: "95%",
    alignItems: "center",
    marginBottom: 30,
  },
  sosyalicon: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    width: "100%",
  },
  sosyalicons: {
    width: 40,
    height: 40,
    marginBottom: 5,
    tintColor: "grey",
  },
  storeicon: {
    width: 150,
    height: 80,
  },
  moneycard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#dcdcdc",
    padding: 10,
  },
  isoicons: {
    width: 60,
    height: 60,
    margin: 5,
  },
  bankicons: {
    width: 60,
    height: 40,
    margin: 5,
  },
  maximum: {
    width: 120,
    height: 40,
    margin: 5,
  },
  yapikredi: {
    width: 80,
    height: 40,
    margin: 5,
  },
  finansbank: {
    width: 150,
    height: 40,
    margin: 5,
  },
  axess: {
    width: 45,
    height: 40,
    margin: 5,
  },
});

export default Footyer;
