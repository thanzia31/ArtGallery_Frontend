export interface User{
    userId : number;
    firstName:string;
    lastName:string;
    email:string;
    password:string;
    roleId : number;
    createdOn : Date  
    createdBy: Date;
    lastUpdatedOn:Date;
    lastUpdatedBy : Date;
    isEmailVerified:boolean;
    otpSentTime:Date;

}
