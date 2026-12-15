const image=(id:string)=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;
export const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'] as const;
export type Period='monthly'|'quarterly'|'yearly';
export const gym={
 name:'FORM',descriptor:'FITNESS / BENGALURU',tagline:'Find your form.',monogram:'F/',demo:true,website:'https://example.com',
 theme:{background:'#171817',surface:'#222422',paper:'#f2f1eb',accent:'#f27a45',accentInk:'#171817'},
 contact:{phone:'',whatsapp:'',email:'hello@example.com',address:'24, Studio Lane, Indiranagar, Bengaluru 560038',mapQuery:'Indiranagar Bengaluru',instagram:'https://www.instagram.com/',note:'Fictional demo address. No physical studio operates here.'},
 timezone:'Asia/Kolkata',
 hours:days.map(day=>({day,open:day==='Sunday'?'08:00':'06:00',close:day==='Sunday'?'14:00':'22:00'})),
 images:{hero:image('photo-1534438327276-14e5300c3a48'),studio:image('photo-1571902943202-507ec2618e8f'),training:image('photo-1517836357463-d25dfeac3438'),yoga:image('photo-1544367567-0f2fcb009e0b')},
 stats:[{value:450,suffix:'+',label:'Members in motion'},{value:30,suffix:'+',label:'Weekly class sessions'},{value:8,suffix:'',label:'Dedicated coaches'},{value:12000,suffix:'',label:'Sq. ft. to make it happen'}],
 programs:[
 {id:'strength',name:'Strength training',short:'Build a stronger everyday.',description:'Progressive strength work with free weights and well-chosen machines. Build technique first, then confidence under the bar.',level:'All levels',duration:'45–60 min',image:image('photo-1534438327276-14e5300c3a48'),features:['Movement assessment','Progressive programming','Coach-led technique']},
 {id:'cardio',name:'Cardio & conditioning',short:'Find another gear.',description:'A purposeful mix of intervals, endurance and recovery. Train your engine at a pace that works for you.',level:'Scalable intensity',duration:'45 min',image:image('photo-1538805060514-97d9cc17730c'),features:['Intervals & endurance','Heart-rate aware training','Scalable sessions']},
 {id:'personal',name:'Personal training',short:'Your goal. Your game plan.',description:'One-to-one coaching built around your starting point, schedule and goals. Thoughtful accountability, session by session.',level:'Personalised',duration:'60 min',image:image('photo-1517836357463-d25dfeac3438'),features:['Individual assessment','Personal training plan','Regular progress reviews']},
 {id:'yoga',name:'Yoga & mobility',short:'Make space to move.',description:'Balance strength with stillness. Guided movement, breathwork and mobility to reconnect with how your body feels.',level:'All levels',duration:'60 min',image:image('photo-1544367567-0f2fcb009e0b'),features:['Guided yoga practice','Mobility & recovery','Breath-led movement']},
 {id:'group',name:'Group classes',short:'Better, together.',description:'Shared energy. Individual progress. A varied mix of coach-led sessions that makes showing up something to look forward to.',level:'All levels',duration:'45 min',image:image('photo-1518611012118-696072aa579a'),features:['Small group coaching','Varied weekly sessions','Supportive community']}
 ],
 memberships:[
 {id:'open',name:'Open floor',description:'Your space. Your pace.',prices:{monthly:2499,quarterly:6499,yearly:22999},features:['Full gym floor access','Strength & cardio equipment','Induction with a coach','Changing rooms & lockers'],featured:false},
 {id:'studio',name:'Studio plus',description:'A little structure. A lot of possibility.',prices:{monthly:3499,quarterly:8999,yearly:31999},features:['Everything in Open floor','Unlimited group classes','Yoga & mobility sessions','Monthly progress check-in'],featured:true},
 {id:'coach',name:'Coached',description:'Your ambition, with a game plan.',prices:{monthly:7999,quarterly:21999,yearly:79999},features:['Everything in Studio plus','8 personal sessions / month','Individual training programme','Dedicated coach check-ins'],featured:false}
 ],
 trainers:[
 {id:'arjun',name:'Arjun Mehta',role:'Strength & performance',initials:'AM',qualification:'Demo credential: ACE Certified Personal Trainer',experience:'8 years · illustrative',bio:'Arjun takes a technique-first approach to lifting, helping you build a foundation you can keep coming back to.',specialties:['Strength fundamentals','Athletic conditioning','Movement quality']},
 {id:'isha',name:'Isha Rao',role:'Yoga & mindful movement',initials:'IR',qualification:'Demo credential: RYT 500',experience:'6 years · illustrative',bio:'Isha brings a calm, inclusive approach to practice, with a focus on breath, mobility and meeting yourself where you are.',specialties:['Vinyasa flow','Mobility','Breathwork']},
 {id:'kabir',name:'Kabir Sethi',role:'Conditioning & group training',initials:'KS',qualification:'Demo credential: NASM Certified Personal Trainer',experience:'7 years · illustrative',bio:'Kabir designs energetic, scalable sessions that turn consistency into a habit, with room for every fitness level.',specialties:['Conditioning','Group coaching','Endurance']}
 ],
 schedule:[
 {id:1,day:'Monday',time:'06:30',activity:'Strength',name:'Foundations',trainer:'Arjun Mehta',duration:60},
 {id:2,day:'Monday',time:'08:00',activity:'Yoga',name:'Morning flow',trainer:'Isha Rao',duration:60},
 {id:3,day:'Monday',time:'18:30',activity:'Conditioning',name:'Engine room',trainer:'Kabir Sethi',duration:45},
 {id:4,day:'Tuesday',time:'07:00',activity:'Conditioning',name:'Move & sweat',trainer:'Kabir Sethi',duration:45},
 {id:5,day:'Tuesday',time:'19:00',activity:'Strength',name:'Lift together',trainer:'Arjun Mehta',duration:60},
 {id:6,day:'Wednesday',time:'06:30',activity:'Strength',name:'Foundations',trainer:'Arjun Mehta',duration:60},
 {id:7,day:'Wednesday',time:'18:00',activity:'Yoga',name:'Reset & restore',trainer:'Isha Rao',duration:60},
 {id:8,day:'Thursday',time:'07:00',activity:'Conditioning',name:'Engine room',trainer:'Kabir Sethi',duration:45},
 {id:9,day:'Thursday',time:'19:00',activity:'Yoga',name:'Slow flow',trainer:'Isha Rao',duration:60},
 {id:10,day:'Friday',time:'06:30',activity:'Strength',name:'Lift together',trainer:'Arjun Mehta',duration:60},
 {id:11,day:'Friday',time:'18:30',activity:'Conditioning',name:'Friday finish',trainer:'Kabir Sethi',duration:45},
 {id:12,day:'Saturday',time:'08:00',activity:'Group',name:'Weekend crew',trainer:'Kabir Sethi',duration:45},
 {id:13,day:'Saturday',time:'10:00',activity:'Yoga',name:'Stretch & reset',trainer:'Isha Rao',duration:60},
 {id:14,day:'Sunday',time:'09:00',activity:'Yoga',name:'Sunday slow down',trainer:'Isha Rao',duration:60}
 ],
 gallery:[{title:'Room to get stronger',category:'Strength',image:image('photo-1534438327276-14e5300c3a48')},{title:'Your daily starting line',category:'Studio',image:image('photo-1571902943202-507ec2618e8f')},{title:'Focus on your form',category:'Strength',image:image('photo-1517836357463-d25dfeac3438')},{title:'Find your quiet',category:'Studio',image:image('photo-1544367567-0f2fcb009e0b')},{title:'A little more momentum',category:'Cardio',image:image('photo-1538805060514-97d9cc17730c')},{title:'Energy we share',category:'Community',image:image('photo-1518611012118-696072aa579a')}],
 facilities:[{name:'Strength floor',detail:'Free weights, racks & resistance machines'},{name:'Cardio zone',detail:'Treadmills, bikes & conditioning space'},{name:'Movement studio',detail:'A dedicated space for yoga & group classes'},{name:'The essentials',detail:'Lockers, changing rooms & showers'}],
 testimonials:[{name:'Neha R.',program:'Studio plus member',quote:'The coaches make the basics feel approachable. For the first time, showing up feels like the best part of my day.'},{name:'Rohan S.',program:'Open floor member',quote:'Room to train, a thoughtful setup, and people who remember your name. It is the kind of place that makes consistency easier.'},{name:'Aanya K.',program:'Coached member',quote:'Having a plan has changed the way I train. Every session has a purpose, and I feel more confident walking onto the floor.'}]
};
