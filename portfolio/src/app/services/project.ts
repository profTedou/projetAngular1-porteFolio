export class Project {
  id!: number;
  title!: string;
  category!: string;
  description!: string;
  technologies!: string[];
  period!: string;
  objectives!: string;
  achievements!: string[];
  gitHubUrl!: string;
  liveUrl!: string;
  image!: string;

  constructor(id: number, title: string, category: string, description: string, technologies: string[], period: string, objectives: string, achievements: string[], gitHubUrl: string, liveUrl: string, image: string) {
    this.id = id;
    this.title = title;
    this.category = category;
    this.description = description;
    this.technologies = technologies;
    this.period = period;
    this.objectives = objectives;
    this.achievements = achievements;
    this.gitHubUrl = gitHubUrl;
    this.liveUrl = liveUrl;
    this.image = image;
  }
}
