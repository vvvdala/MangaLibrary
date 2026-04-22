export default class UserDto {
  name;
  email;
  id;
  isActivated;
  role;
  avatar;

  constructor(model) {
    this.name = model.name;
    this.email = model.email;
    this.id = model.id;
    this.isActivated = model.isActivated;
    this.role = model.role || "user";
    this.avatar = model.avatar;
  }
}
