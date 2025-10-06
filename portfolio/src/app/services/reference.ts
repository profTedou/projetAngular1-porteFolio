export class Reference {
  id!: number;
  name!: string;
  position!: string;
  company!: string;
  projectType!:string;
  collaborationPeriod!:string;
  location!:string;
  email!:string;
  phone!:string;
  website!:string;
  description!:string;
  projectContext!:string;
  skills!:string[];
  recommendations!:string;

  constructor(id:number,name:string,position:string,company:string,projectType:string,collaborationPeriod:string,location:string,email:string,phone:string,website:string,description:string,projectContext:string,skills:string[],recommendations:string,) {
    this.id = id;
    this.name = name;
    this.position = position;
    this.company = company;
    this.projectType = projectType;
    this.collaborationPeriod = collaborationPeriod;
    this.location = location;
    this.email = email;
    this.phone = phone;
    this.website = website;
    this.description = description;
    this.projectContext = projectContext;
    this.skills = skills;
    this.recommendations = recommendations;
  }
}
