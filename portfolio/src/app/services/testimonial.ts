export class Testimonial {
  id!:number;
  name!: string;
  role!:string;
  company!:string;
  project!:string;
  date!:string;
  rating!:number;
  photo!:string;
  testimonial!:string;
  highlights!:string[];

  constructor(id:number, name:string, role:string,company:string,project:string,date:string,rating:number,photo:string,testimonial:string,highlights:string[]) {
    this.id = id;
    this.name = name;
    this.role = role;
    this.company = company;
    this.project = project;
    this.date = date;
    this.rating = rating;
    this.photo = photo;
    this.testimonial = testimonial;
    this.highlights = highlights;
  }
}
