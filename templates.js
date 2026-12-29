// One entry per business type. To add a template, copy a line and change it.
// a/t: colours, font: heading font, hero: full|split|center, view: grid|list, book: booking form, secs: section order
const R=(a,t,font,icon,line,hero,view,secs,demo,extra={})=>({a,t,font,icon,line,hero,view,secs:secs.split(' '),demo,...extra});
const S='offer cats products about gallery how reviews';
window.T={
Kirana:R('#1d7a3c','#eef8e6','Poppins','🛒','Fresh groceries, delivered','split','grid','cats products offer how about reviews',[['Basmati rice 5 kg',420],['Mustard oil 1 L',180]]),
Nursery:R('#155233','#f3efe2','Playfair Display','🪴','Bring nature home','full','grid','cats products services offer gallery about reviews',[['Money plant',199],['Areca palm',499]],{services:['Garden design','Vertical garden','Plants on rent','Landscaping']}),
Salon:R('#6b2150','#fbeef5','Cormorant Garamond','💇','Look good, feel great','center','list','about products book gallery offer reviews',[['Haircut',149],['Bridal makeup',4999]],{book:'Book an appointment'}),
Restaurant:R('#9a2b12','#fff1e0','Lora','🍛','Hot and tasty food','full','list','offer cats products book gallery about reviews',[['Veg thali',120],['Paneer biryani',180]],{book:'Reserve a table'}),
Clothing:R('#111111','#f4f1ee','Bodoni Moda','👗','New season collection','full','grid','cats products offer gallery about reviews',[['Silk saree',1499],['Cotton kurti',499]]),
Electronics:R('#0b4ea2','#eaf1fb','Space Grotesk','💻','Latest tech at fair prices','split','grid',S,[['LED TV',12999],['Speaker',999]]),
'Mobile Shop':R('#3b2bb0','#efedff','Space Grotesk','📱','Phones and accessories','split','grid',S,[['Charger',499],['Earphones',299]]),
'Mobile Repair':R('#16418c','#e8f0fd','Poppins','🔧','Quick, careful repairs','split','list','products book how reviews',[['Screen change',999],['Battery change',499]],{book:'Request a repair'}),
Medical:R('#00695c','#e6f5f2','Inter','💊','Health essentials near you','center','grid','cats products about how',[['Hand sanitiser',80],['Thermometer',199]],{note:'Prescription medicines are not sold online. Please visit the shop with a valid prescription.'}),
'Housekeeping':R('#0e5a6d','#e6f3f6','Manrope','🧹','Spotless homes and offices','center','list','about products book gallery reviews',[['Deep cleaning',1999],['Sofa cleaning',499]],{book:'Request a quote'}),
'Home Services':R('#0e5a6d','#e2f4f7','Manrope','🛠️','Help at your doorstep','split','list','products book about reviews',[['Plumber visit',199],['Electrician visit',249]],{book:'Book a visit'}),
Other:R('#3f3d8f','#eeedfb','Inter','🏪','Welcome to our shop','split','grid',S,[['Item one',100],['Item two',200]])};
