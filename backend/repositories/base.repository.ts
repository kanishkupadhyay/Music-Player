import mongoose from "mongoose";

export class BaseRepository<T> {
  public model: any;

  constructor(model: any) {
    this.model = model;
  }

  public async create(data: Partial<T>): Promise<T> {
    const doc = new this.model(data);
    const savedDoc = await doc.save();
    return savedDoc;
  }

  public async count(filter: any): Promise<number> {
    const totalCount = await this.model.countDocuments(filter);
    return totalCount;
  }

  public async findOne(key: string, value: string): Promise<T> {
    const doc = await this.model.findOne({ [key]: value });
    return doc;
  }

  public async findWithPagination(filter: any, skip: number, limit: number) {
    const trips = await this.model
      .find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    return trips;
  }

  public async update(id: string, data: Partial<T>) {
    const updatedDoc = await this.model.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true },
    );
    return updatedDoc;
  }

  public async findById(id: string): Promise<T> {
    const model = await this.model.find({
      _id: new mongoose.Types.ObjectId(id),
    });
    return model[0];
  }

  public async findByFieldName(field: string, value: string | mongoose.Types.ObjectId): Promise<T> {
    const model = await this.model.find({
      [field]: value,
    });
    return model[0];
  }

  public async checkIfFieldAlreadyExists(
    field: string,
    value: string,
  ): Promise<boolean> {
    const alreadyExists = await this.model.exists({ [field]: value });

    return !!alreadyExists;
  }
}
