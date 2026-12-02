export class User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  companyname: string;
  address: string;
  createdAt?: string;
  updatedAt?: string;

  constructor(
    id: string,
    email: string,
    address: string = '',
    name: string = '',
    mobile: string = '',
    companyname: string = '',
    createdAt?: string,
    updatedAt?: string,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.mobile = mobile;
    this.companyname = companyname;
    this.address = address;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
