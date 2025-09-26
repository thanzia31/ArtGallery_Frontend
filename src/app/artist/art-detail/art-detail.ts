import { ChangeDetectorRef, Component, OnInit,inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ArtService } from '../../services/art-service';
import { Art } from '../../model/art';
import { CommonModule, DatePipe } from '@angular/common';
import { Category } from '../../model/category';
import { User } from '../../model/user';
import { LoginService } from '../../services/login-service';

@Component({
  selector: 'app-art-detail',
  imports: [DatePipe,CommonModule,RouterLink],
  templateUrl: './art-detail.html',
  styleUrl: './art-detail.scss'
})
export class ArtDetail implements OnInit {

  route=inject(ActivatedRoute);
  artService = inject(ArtService);
  loginService=inject(LoginService);
  art!:Art;
  cdr=inject(ChangeDetectorRef);
  category: Category[]=[];
  users:User[]=[];
  currUserId!:number;
  artId!:number;
  liked!:boolean;
  likeCount!:number;
 

  ngOnInit(): void {

    this.getArt();
    this.getCategory();
    this.getUsers();
    this.getUserId();
    this.getLikeCount();

    this.artService.addViews(this.artId).subscribe({
      next:(res) => {
        console.log("View added successfully");
        
        this.getArt();
        this.cdr.detectChanges();
      }
    })
    
   
  }

  getArt()
  {
    const id=Number(this.route.snapshot.paramMap.get('id'));
    console.log(id);
    this.artId=id;
    this.artService.getArtById(id).subscribe({
      next :(res) =>
      {
        this.art=res;
        this.cdr.detectChanges();
        console.log(this.art)
      }
    })
  }
getLikeCount()
{
  this.artService.likeCount(this.artId).subscribe({
    next : (res) => 
    {
      this.likeCount=res;
      console.log("Like count",this.likeCount)
      this.cdr.detectChanges();
    }
  })
}


  getCategory()
  {
    this.artService.getCategory().subscribe({
      next : (res) =>
      {
        this.category=res;
        this.cdr.detectChanges();
      }
    })
  }

  get CategoryName() : string
  {
    return this.category.find(c=> c.categoryId == this.art.categoryId)?.categoryName || '';
  }

  getUsers()
  {
    this.loginService.getAllUsers().subscribe({
      next : (res) => {
        this.users=res;
        console.log("username",this.users);
        this.cdr.detectChanges();
      }
    })
  }

  get UserName() : string
  {
    return this.users.find(u => u.userId == this.art.artistId)?.firstName || '';
  }
  downloadImage() {
  if (!this.art || !this.art.image) return;

  const byteCharacters = atob(this.art.image); // decode base64
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: 'image/png' });
  const url = window.URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = this.art.title + ".png"; // filename
  link.click();

  window.URL.revokeObjectURL(url); // cleanup
}

  getUserId()
    {
      this.loginService.getuser().subscribe({
        next : (res) =>
        {
          this.currUserId = res.id;
           this.checkLiked();
          console.log("userid resss" , res)
          console.log("userid" , this.currUserId)
          this.cdr.detectChanges();
        }
      })
    }
like()
{
  this.artService.like(this.currUserId,this.artId).subscribe({
    next : (res) =>
    {
      console.log("Art like successfully");
      this.getLikeCount();
      this.checkLiked();
      this.cdr.detectChanges();
    },
    error : (err) => 
    {
      console.log("Error Liking art");
    }
  })
}

dislike()
{
  this.artService.dislike(this.currUserId,this.artId).subscribe({
    next : (res) =>
    {
      console.log("Art disliked successfully");
      this.getLikeCount();
      this.checkLiked();
      this.cdr.detectChanges();
    },
    error : (err) => {
      console.log("Error disliking art",err);
    }
  })
}

checkLiked()
{
  this.artService.checkLiked(this.currUserId,this.artId).subscribe({
    next : (res) =>
    {
      this.liked=res;
      console.log("liked or not" , this.liked)
      this.cdr.detectChanges();
    }
  })
}


}
