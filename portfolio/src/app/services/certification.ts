export class Certification {
  id!:number;
  title!: string;
  provider!: string;
  type!: string;
  date!: string;
  expiryDate!: string;
  credentialId!: string;
  description!: string;
  skills!: string[];
  verificationUrl!: string;
  image!: string;

  constructor(id:number, title: string, provider: string, type:string, date:string, expiryDate:string,credentialId:string, description: string, skills:string[], verificationUrl:string, image:string,) {
    this.id = id;
    this.title = title;
    this.provider = provider;
    this.type = type;
    this.date = date;
    this.expiryDate = expiryDate;
    this.credentialId = credentialId;
    this.description = description;
    this.skills = skills;
    this.verificationUrl = verificationUrl;
    this.image = image;
  }
}
