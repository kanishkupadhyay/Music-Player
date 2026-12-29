interface SingerEntity {
  _id: string | { toString(): string };
  name: string;
  stageName?: string;
  slug: string;
  bio?: string;
  profileImage: string;
  genres?: string[];
  country?: string;
  socialLinks?: {
    instagram?: { username: string; followersCount?: number | string };
    youtube?: string;
    facebook?: string;
  };
}

class SingerFactory {
  public id: string;
  public name: string;
  public stageName?: string;
  public slug: string;
  public bio?: string;
  public profileImage: string;
  public genres?: string[];
  public country?: string;
  public socialLinks?: SingerEntity["socialLinks"];

  constructor({
    _id,
    name,
    stageName,
    slug,
    bio,
    profileImage,
    genres,
    country,
    socialLinks,
  }: SingerEntity) {
    this.id = _id.toString();
    this.name = name;
    this.stageName = stageName;
    this.slug = slug;
    this.bio = bio;
    this.profileImage = profileImage;
    this.genres = genres;
    this.country = country;
    this.socialLinks = socialLinks;
  }

  public static fromEntity(singerInfo: SingerEntity) {
    return new SingerFactory(singerInfo);
  }
}

export default SingerFactory;
