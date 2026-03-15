import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Signals for state management
  currentStep = signal(1); // 1: Debit, 2: Credit, 3: Animation, 4: Success
  isOverlayActive = signal(false);
  message_for_debit =  "Enter your debit account number";
  message_for_credit =  "Enter your credit account number";
  message_for_submit =  "Submit";
  message_for_send =  "Send";
  debitAccount = '';
  creditAccount = '';
  debitAccountnumber: string = '';
 clickcounter=0;
  showSuccess = signal(false);
for_credit_ui(){
    this.message_for_debit =  "Enter your credit account number";
    this.message_for_submit =  "Send";
    this.clickcounter++;
    this.debitAccount = ''; 

    if(this.clickcounter == 2){

    setTimeout(() => {

      this.clickcounter = 0;   // loader hide
     this.showSuccess.set(true);
console.log(this.clickcounter);
    },
     10000); // 10 seconds

  }

  }
  submitDebit() {
    if (this.debitAccount) this.currentStep.set(2);
  }
  submitCredit() {
    if (this.creditAccount) {
      this.currentStep.set(3);
      this.isOverlayActive.set(true);
      
      // Run animation for 15 seconds
      setTimeout(() => {
        this.currentStep.set(4);
        this.isOverlayActive.set(false);
      }, 15000);
    }
  }



}
