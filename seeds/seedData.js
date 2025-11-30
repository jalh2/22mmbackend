const mongoose = require('mongoose')
const dotenv = require('dotenv')
const connectDB = require('../config')
const User = require('../models/userModel')
const Home = require('../models/homeModel')
const About = require('../models/aboutModel')
const { WorkshopHeader, WorkshopInfo, WorkshopPost } = require('../models/workshopModel')
const { OutreachHeader, OutreachInfo, OutreachPost } = require('../models/outreachModel')
const { TeamHeader, TeamMember } = require('../models/teamModel')
const Donate = require('../models/donateModel')
const Contact = require('../models/contactModel')

dotenv.config()
connectDB()

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany()
    await Home.deleteMany()
    await About.deleteMany()
    
    await WorkshopHeader.deleteMany()
    await WorkshopInfo.deleteMany()
    await WorkshopPost.deleteMany()

    await OutreachHeader.deleteMany()
    await OutreachInfo.deleteMany()
    await OutreachPost.deleteMany()

    await TeamHeader.deleteMany()
    await TeamMember.deleteMany()

    await Donate.deleteMany()
    await Contact.deleteMany()
    
    console.log('Data cleared')

    // 1. Users
    await User.create({
      username: 'admin',
      password: 'password123',
      role: 'superAdmin'
    })
    console.log('SuperAdmin created')

    // 2. Home Page
    await Home.create({
      header: {
        title: 'The 26Minutes Ministry',
        logo: ''
      },
      hero: {
        text: 'Empower individuals and communities to know, live, and share the Word of God.',
        images: [] 
      },
      snippets: {
        about: {
          title: 'Who We Are',
          content: 'We are a Christian ministry driven by a single, foundational purpose: to teach the pure Word of God. Our goal is to equip believers with a deep understanding of their faith and to reach all nations, tribes, and tongues with the truth of the Gospel.',
          image: ''
        },
        news: {
          title: 'Latest Updates',
          show: true
        },
        workshop: {
          title: 'Community Workshops',
          content: 'We operate in two communities in Liberia, West Africa. Monthly workshops are held in each group neighborhood.',
          image: ''
        },
        outreach: {
          title: 'Outreach Programs',
          content: 'Celebrating Christ, Bible Teaching on “The Armor of God,” outdoor sport activities, fellowship with the saints.',
          image: ''
        },
        donate: {
          title: 'Support Our Mission',
          content: 'Join us as we seek to see the world changed, one heart at a time, by the power of God\'s Word.',
          image: ''
        },
        gallery: {
          title: 'Our Gallery',
          show: true
        },
        contact: {
          title: 'Get in Touch',
          content: 'evennow122@yahoo; 1-330-634-5880'
        }
      },
      footer: {
        contactInfo: 'The 26Minutes Ministry',
        address: 'Liberia, West Africa',
        phone: '1-330-634-5880'
      }
    })
    console.log('Home Page seeded')

    // 3. About Page
    await About.create({
      bio: {
        title: 'Our Story',
        content: `The Lord drew us in 2005 and led us into His service. As a young family we began Bible Study at home with our children. Then we expanded to Saturday Bible teaching for youths in the community. We had a love for the Lord and to see others come to His saving Grace. We were seeking the Lord and was led to the Thru the Bible Program online. Today we are on a mission to add to their work by sharing the teachings of Dr Vernon McGee. As he says, “The Whole Word for the Whole World”.

We are a Christian ministry driven by a single, foundational purpose: to teach the pure Word of God. Our goal is to equip believers with a deep understanding of their faith and to reach all nations, tribes, and tongues with the truth of the Gospel. Join us as we seek to see the world changed, one heart at a time, by the power of God's Word.`
      },
      mission: {
        title: 'Mission Statement',
        content: `To faithfully teach and proclaim the pure Word of God, making disciples and equipping believers to live according to His truth in their communities.

Matthew 28:19-20 – "Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, and teaching them to obey everything I have commanded you."

2 Timothy 4:2 – "Preach the word; be prepared in season and out of season; correct, rebuke and encourage—with great patience and careful instruction."`
      },
      vision: {
        title: 'Vision Statement',
        content: `To see communities transformed by the living Word of God by teaching the pure Word of God with sincerity of heart based on the revelation in the Bible. This ministry is not a Church or a church replacement. Our goal is to provide Bible study resources that will help Pastors, ministers and layperson be properly equipped to carry out the great commission of our Lord and savior Jesus Christ.

Matthew 28:19-20 - “Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, and teaching them to obey everything I have commanded you. And surely I am with you always, to the very end of the age.”

Romans 12:2 – "Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God’s will is—his good, pleasing and perfect will."

Isaiah 55:11 – "So is my word that goes out from my mouth: It will not return to me empty, but will accomplish what I desire and achieve the purpose for which I sent it."`
      },
      goals: {
        title: 'Our Purpose',
        content: `To empower individuals and communities to know, live, and share the Word of God, fostering a deep relationship with Christ and reflecting His love and truth to the world.

John 8:31-32 – "To the Jews who had believed him, Jesus said, 'If you hold to my teaching, you are really my disciples. Then you will know the truth, and the truth will set you free.'"

Colossians 3:16 – "Let the word of Christ dwell in you richly as you teach and admonish one another with all wisdom through psalms, hymns, and songs from the Spirit, singing to God with gratitude in your hearts."`
      }
    })
    console.log('About Page seeded')

    // 4. Workshops
    await WorkshopHeader.create({
      title: 'Workshops',
      description: 'We operate in two communities in Liberia, West Africa. Monthly workshops are held in each group neighborhood.'
    })
    await WorkshopInfo.create({
      title: 'Community Support',
      content: 'There is rice distribution done at each workshop on a quarterly basis.'
    })
    console.log('Workshops seeded')

    // 5. Outreach
    await OutreachHeader.create({
      title: 'Outreach',
      description: 'Reaching communities with the love of Christ.'
    })
    await OutreachInfo.create({
      title: 'Camps 2025',
      content: 'Camps 2025 to be held in December 2025 in each community. Days event includes celebrating Christ, Bible Teaching on “The Armor of God,” outdoor sport activities, fellowship with the saints of the Lord Jesus Christ.'
    })
    console.log('Outreach seeded')

    // 6. Team
    await TeamHeader.create({
      title: 'Our Team',
      description: 'Dedicated servants of the Lord.'
    })
    console.log('Team seeded')

    // 7. Donate
    await Donate.create({
      title: 'Donate',
      description: 'Support The 26Minutes Ministry',
      infoText: 'Your support helps us empower individuals and communities to know, live, and share the Word of God.',
      paypalLink: '',
      stripeLink: ''
    })
    console.log('Donate seeded')

    // 8. Contact
    await Contact.create({
      title: 'Contact Us',
      description: 'Get in touch with us for more information.',
      address: 'Liberia, West Africa',
      email: 'evennow122@yahoo',
      phone: '1-330-634-5880'
    })
    console.log('Contact seeded')

    console.log('Seeding complete')
    process.exit(0)
  } catch (error) {
    console.error('Error seeding data:', error)
    process.exit(1)
  }
}

seedData()
