import { IMessage } from './message.model';
import { IOrder } from './order.model';
import { ITestimonial } from './testimonial.model';
export interface IDashboard{
    pendingOrdersCount:number;
    pendingTestimonialsCount:number;
    unseenMessagesCount:number;
    pendingOrders:IOrder[];
    pendingTestimonials:ITestimonial[];
    unseenMessages:IMessage[];
}
