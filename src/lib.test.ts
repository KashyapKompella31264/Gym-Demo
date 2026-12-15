import {isOpen,localNow,validVisit,calculateBmi,whatsappUrl} from './lib.ts';
function assert(value:boolean,message:string){if(!value)throw new Error(message);}
assert(!isOpen(new Date('2026-12-14T00:29:00Z')),'Closed before opening');
assert(isOpen(new Date('2026-12-14T00:30:00Z')),'Open at 06:00 IST');
assert(!isOpen(new Date('2026-12-14T16:30:00Z')),'Closed at closing time');
assert(!isOpen(new Date('2026-12-13T08:30:00Z')),'Sunday closes earlier');
assert(localNow(new Date('2026-12-14T19:00:00Z')).date==='2026-12-15','Indian date rollover');
assert(!validVisit('2026-12-14','05:30',new Date('2026-12-13T00:00Z')),'Reject before opening');
assert(validVisit('2026-12-14','06:30',new Date('2026-12-13T00:00Z')),'Accept future visit');
assert(!validVisit('2026-02-30','08:00',new Date('2026-01-01T00:00Z')),'Reject impossible date');
assert(!validVisit('2026-12-14','08:00',new Date('2026-12-15T00:00Z')),'Reject past date');
assert(calculateBmi(70,175)===22.9,'BMI calculation');
assert(calculateBmi(70,0)===null&&calculateBmi(NaN,175)===null,'Reject invalid BMI inputs');
assert(whatsappUrl('hello')===null,'Demo mode does not send enquiries');
console.log('12 checks passed: hours, India timezone, date validation, BMI and demo WhatsApp.');
