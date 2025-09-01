const sampleListings = [
  {
    title: "Taj Mahal Palace",
    description: "Luxury sea-facing hotel in Mumbai.",
    image: {
      filename: "tajmahalpalace1",
      url: "https://media.cntraveler.com/photos/5d9c7e2c07750e00087015e7/16:9/w_2560%2Cc_limit/Taj-Mahal-Palace_2019_TheTajMahalPalaceMumbai-TheTajMahalHotelMumbai.jpg"
    },
    price: 8500,
    location: "Mumbai",
    country: "India"
  },
  {
    title: "The Oberoi Udaivilas",
    description: "A majestic hotel with lake views and traditional architecture.",
    image: {
      filename: "oberoiudaivilas1",
      url: "https://media.cntraveler.com/photos/57194f0fd2e7b1640f9ec4f1/master/pass/the-oberoi-udaivilas-udaipur-india-108464-1.jpg"
    },
    price: 10500,
    location: "Udaipur",
    country: "India"
  },
  {
    title: "The Leela Palace New Delhi",
    description: "Modern luxury hotel located in the heart of Delhi.",
    image: {
      filename: "leeladelhi1",
      url: "https://www.theleela.com/prod/content/assets/styles/standard_desktop_2x/public/2021-10/DELUXE%20ROOM%20WITH%20KING%20BED.jpg"
    },
    price: 9200,
    location: "New Delhi",
    country: "India"
  },
  {
    title: "Rambagh Palace Jaipur",
    description: "Once a royal residence, now a world-class heritage hotel.",
    image: {
      filename: "rambagh1",
      url: "https://static.toiimg.com/thumb/msid-81238789,width-1280,height-720,resizemode-4/81238789.jpg"
    },
    price: 9800,
    location: "Jaipur",
    country: "India"
  },
  {
    title: "The Lalit Grand Palace Srinagar",
    description: "Scenic views and royal experience in Kashmir.",
    image: {
      filename: "lalitkashmir1",
      url: "https://www.thelalit.com/images/gallery/srinagar-hotel/large/hotel-front-view-1.jpg"
    },
    price: 8700,
    location: "Srinagar",
    country: "India"
  },
  {
    title: "ITC Maratha Mumbai",
    description: "Elegant blend of heritage and luxury near Mumbai airport.",
    image: {
      filename: "itcmaratha1",
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/15/b5/c7/57/itc-maratha-mumbai-a.jpg"
    },
    price: 7600,
    location: "Mumbai",
    country: "India"
  },
  {
    title: "Umaid Bhawan Palace Jodhpur",
    description: "Majestic sandstone palace hotel on a hilltop.",
    image: {
      filename: "umaidbhawan1",
      url: "https://media.tacdn.com/media/attractions-content--1x-1/0b/e9/e1/3e.jpg"
    },
    price: 11000,
    location: "Jodhpur",
    country: "India"
  },
  {
    title: "JW Marriott Mussoorie",
    description: "Hill station retreat with mountain views and luxury.",
    image: {
      filename: "jwmarriottmussoorie",
      url: "https://www.marriott.com/content/dam/marriott-renditions/DEDJW/dedjw-exterior-0037-hor-feat.jpg"
    },
    price: 7900,
    location: "Mussoorie",
    country: "India"
  },
  {
    title: "The St. Regis Mumbai",
    description: "Skyscraper luxury with city views and rooftop bar.",
    image: {
      filename: "stregismumbai",
      url: "https://www.stregismumbai.com/resourcefiles/home-slide/st-regis-mumbai-exterior.jpg"
    },
    price: 8800,
    location: "Mumbai",
    country: "India"
  },
  {
    title: "Taj Falaknuma Palace Hyderabad",
    description: "A luxurious palace hotel offering a royal stay.",
    image: {
      filename: "falaknuma1",
      url: "https://media.architecturaldigest.in/wp-content/uploads/2020/06/Taj-Falaknuma-Palace-1366x768.jpg"
    },
    price: 9900,
    location: "Hyderabad",
    country: "India"
  },
    {
    title: "Evolve Back Kabini",
    description: "Jungle resort along the river, perfect for nature lovers.",
    image: {
      filename: "evolvekabini",
      url: "https://www.evolveback.com/wp-content/uploads/2022/10/kabini_banner_02.jpg"
    },
    price: 8800,
    location: "Kabini",
    country: "India"
  },
  {
    title: "Wildflower Hall Shimla",
    description: "Luxury Himalayan resort with cedar forest surroundings.",
    image: {
      filename: "wildflowerhall",
      url: "https://www.oberoihotels.com/images/managed/propertyimages/property_shm_wfh_exterior_banner.jpg"
    },
    price: 9600,
    location: "Shimla",
    country: "India"
  },
  {
    title: "The Tamara Coorg",
    description: "A tranquil hill station retreat surrounded by plantations.",
    image: {
      filename: "tamaracoorg",
      url: "https://cdn.tamarahotels.com/wp-content/uploads/2019/10/the-tamara-coorg-hotel.jpg"
    },
    price: 8200,
    location: "Coorg",
    country: "India"
  },
  {
    title: "Alila Fort Bishangarh",
    description: "Fort-turned-luxury hotel near Jaipur with panoramic views.",
    image: {
      filename: "alilafort",
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1b/f6/2b/0d/alila-fort-bishangarh.jpg"
    },
    price: 9400,
    location: "Bishangarh",
    country: "India"
  },
  {
    title: "The Westin Goa",
    description: "Modern beachside luxury with pool and spa.",
    image: {
      filename: "westingoa",
      url: "https://www.westingoa.com/resourcefiles/home-slide/01.jpg"
    },
    price: 7300,
    location: "Goa",
    country: "India"
  },
  {
    title: "The Oberoi Amarvilas Agra",
    description: "Uninterrupted views of the Taj Mahal with luxury stay.",
    image: {
      filename: "amarvilas",
      url: "https://www.oberoihotels.com/images/managed/propertyimages/property_agr_ama_exterior_banner.jpg"
    },
    price: 9900,
    location: "Agra",
    country: "India"
  },
  {
    title: "Trident Hotel Chennai",
    description: "Business and leisure hotel near Chennai airport.",
    image: {
      filename: "tridentchennai",
      url: "https://www.tridenthotels.com/images/gallery/chennai/large/chennai-hotel-exterior.jpg"
    },
    price: 6900,
    location: "Chennai",
    country: "India"
  },
  {
    title: "Marriott Resort & Spa Kochi",
    description: "Backwater views and traditional Kerala hospitality.",
    image: {
      filename: "marriottkochi",
      url: "https://www.marriott.com/content/dam/marriott-renditions/COKMC/cokmc-exterior-0032-hor-feat.jpg"
    },
    price: 8100,
    location: "Kochi",
    country: "India"
  },
  {
    title: "Le Méridien Mahabaleshwar",
    description: "Luxury hill retreat with infinity pool and misty views.",
    image: {
      filename: "meridienmaha",
      url: "https://www.lemeridienmahabaleshwar.com/resourcefiles/home-slide/exterior-pool-view.jpg"
    },
    price: 8400,
    location: "Mahabaleshwar",
    country: "India"
  },
  {
    title: "Ananda in the Himalayas",
    description: "World-class wellness retreat in Rishikesh.",
    image: {
      filename: "anandahimalaya",
      url: "https://www.anandaspa.com/uploads/slideshowimages/1673940527-ananda-exterior.jpg"
    },
    price: 12000,
    location: "Rishikesh",
    country: "India"
  },
  {
    title: "Fateh Prakash Palace Udaipur",
    description: "Lakefront royal residence converted into hotel.",
    image: {
      filename: "fatehprakash",
      url: "https://www.hrhhotels.com/files/FPP-Udaipur-Exterior-01.jpg"
    },
    price: 9500,
    location: "Udaipur",
    country: "India"
  },
  {
    title: "Radisson Blu Jaipur",
    description: "Upscale modern hotel close to Jaipur airport.",
    image: {
      filename: "radissonjaipur",
      url: "https://www.radissonhotels.com/imageresizer?image=%2Fdv_web%2Fimage%2Fv1651923130%2Fbrandhub%2Fproperty%2Fradisson-blu%2Fjaipur_india%2FRBJPRExterior.jpg"
    },
    price: 7200,
    location: "Jaipur",
    country: "India"
  },
  {
    title: "ITC Gardenia Bengaluru",
    description: "Eco-luxury hotel in the center of the tech city.",
    image: {
      filename: "itcgardenia",
      url: "https://www.itchotels.com/content/dam/itchotels/in/umbrella/itcgardenia-bengaluru/images/overview/ITC-Gardenia-Exterior.jpg"
    },
    price: 8900,
    location: "Bangalore",
    country: "India"
  },
  {
    title: "Hyatt Regency Chandigarh",
    description: "Comfortable and spacious stay near Elante Mall.",
    image: {
      filename: "hyattchd",
      url: "https://assets.hyatt.com/content/dam/hyatt/hyattdam/images/2022/01/18/1211/Hyatt-Regency-Chandigarh-P013-Exterior-Day.jpg"
    },
    price: 7600,
    location: "Chandigarh",
    country: "India"
  },
  {
    title: "The Zuri White Sands Goa",
    description: "Beach resort with great views and a casino.",
    image: {
      filename: "zurigoa",
      url: "https://www.zurihotels.com/white-sands-goa/wp-content/uploads/sites/3/2022/09/zuri-goa-1.jpg"
    },
    price: 8500,
    location: "Goa",
    country: "India"
  },
  {
    title: "Taj Bengal Kolkata",
    description: "Iconic city hotel with classic luxury.",
    image: {
      filename: "tajbengal",
      url: "https://media-cdn.tripadvisor.com/media/photo-s/12/1e/ca/e5/taj-bengal.jpg"
    },
    price: 8700,
    location: "Kolkata",
    country: "India"
  },
  {
    title: "The Fern Gir Forest Resort",
    description: "Eco-resort near Gir National Park.",
    image: {
      filename: "ferngir",
      url: "https://www.fernhotels.com/images/FERN-GIR-RESORT-exterior.jpg"
    },
    price: 7900,
    location: "Gir",
    country: "India"
  },
  {
    title: "The Raviz Kovalam",
    description: "Luxury clifftop resort with ocean views.",
    image: {
      filename: "ravizkovalam",
      url: "https://www.theraviz.com/wp-content/uploads/2021/05/kovalam-beach.jpg"
    },
    price: 9300,
    location: "Kovalam",
    country: "India"
  },
  {
    title: "The Claridges New Delhi",
    description: "Classic city hotel blending colonial and modern charm.",
    image: {
      filename: "claridgesdelhi",
      url: "https://www.theclaridges.com/assets/images/hotel/claridges-delhi.jpg"
    },
    price: 8000,
    location: "New Delhi",
    country: "India"
  },
  {
    title: "Sterling Ooty Fern Hill",
    description: "Hill station stay with panoramic valley views.",
    image: {
      filename: "sterlingooty",
      url: "https://www.sterlingholidays.com/img-resorts/ooty-fern-hill/resorts-ooty-fern-hill-1.jpg"
    },
    price: 7200,
    location: "Ooty",
    country: "India"
  },
];

module.exports = { data: sampleListings };
