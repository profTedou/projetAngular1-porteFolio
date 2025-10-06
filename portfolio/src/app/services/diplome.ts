export class Diplome{
  id!:number;
  title!:string;
  institution!:string;
  type!:string;
  date!:string;
  location!:string;
  specialization!:string;
  mention!:string;
  description!:string;
  skills!:string[];
  image!:string;

  constructor(id:number,title:string,institution:string,type:string,date:string,location:string,specialization:string,mention:string,description:string,skills:string[],image:string) {
    this.id = id;
    this.title = title;
    this.institution = institution;
    this.type = type;
    this.date = date;
    this.location = location;
    this.specialization = specialization;
    this.mention = mention;
    this.description = description;
    this.skills = skills;
    this.image = image;
  }
}
