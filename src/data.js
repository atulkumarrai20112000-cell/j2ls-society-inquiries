export const inquiries = [
  ['Riverstone Heights','Lucknow','Anil Mishra','9835012460','anil.mishra@example.com','Association Secretary',288,'2025-02-18','Pending'],
  ['Northgate Residency','Indore','Pallavi Jain','9826123571','pallavi.jain@example.com','President',164,'2025-02-16','Contacted'],
  ['Saffron Square','Surat','Dev Patel','9898014682','dev.patel@example.com','Treasurer',236,'2025-02-14','Pending'],
  ['Windermere Society','Kochi','Maria Thomas','9847015793','maria.thomas@example.com','Community Manager',412,'2025-02-12','Demo Scheduled'],
  ['Juniper Court','Nagpur','Siddharth Rao','9823016804','siddharth.rao@example.com','Secretary',305,'2025-02-10','Contacted'],
  ['Marigold Residency','Bhopal','Farah Khan','9893017915','farah.khan@example.com','Joint Secretary',272,'2025-02-08','Proposal Shared'],
  ['Westend Terraces','Chandigarh','Gurpreet Gill','9815018026','gurpreet.gill@example.com','Chairperson',498,'2025-02-06','Converted'],
  ['Fernhill Apartments','Mysuru','Shweta Rao','9845019137','shweta.rao@example.com','Committee Member',142,'2025-02-04','Closed'],
  ['Cobalt Springs','Vadodara','Kunal Shah','9898010248','kunal.shah@example.com','Treasurer',218,'2025-02-02','Pending'],
  ['Ashoka Gardens','Dehradun','Richa Joshi','9756011359','richa.joshi@example.com','Secretary',254,'2025-01-31','Contacted'],
  ['The Grand Arc','Gurugram','Meera Kapoor','9876543220','meera.kapoor@gmail.com','President',390,'2024-11-08','Pending'],
  ['Pinecrest Towers','Noida','Arjun Singh','9876543221','arjun.singh@gmail.com','Treasurer',600,'2024-11-07','Demo Scheduled'],
  ['Bluebell Residency','Bengaluru','Kavita Rao','9876543222','kavita.rao@gmail.com','Secretary',275,'2024-11-06','Contacted'],
  ['Emerald Court','Pune','Nikhil Joshi','9876543223','nikhil.joshi@gmail.com','Chairman',340,'2024-11-05','Proposal Shared'],
  ['Coral Heights','Hyderabad','Lakshmi Rao','9876543224','lakshmi.rao@gmail.com','Joint Secretary',195,'2024-11-04','Pending'],
  ['Willow Gardens','Chennai','Vikram Sethi','9876543225','vikram.sethi@gmail.com','Society Manager',410,'2024-11-03','Closed'],
  ['Skyline Residency','Mumbai','Pooja Desai','9876543226','pooja.desai@gmail.com','Secretary',720,'2024-11-02','Converted'],
  ['Serenity Park','Kolkata','Sourav Das','9876543227','sourav.das@gmail.com','Treasurer',220,'2024-11-01','Contacted'],
  ['Amber Enclave','Ahmedabad','Isha Shah','9876543228','isha.shah@gmail.com','President',360,'2024-10-31','Pending'],
  ['Parkside Villas','Jaipur','Manish Gupta','9876543229','manish.gupta@gmail.com','Chairman',125,'2024-10-30','Demo Scheduled'],
  ['Autumn Leaves','Gurugram','Ritu Malhotra','9876543230','ritu.malhotra@gmail.com','Secretary',480,'2024-10-29','Proposal Shared'],
  ['Crescent Bay','Noida','Aditya Khanna','9876543231','aditya.khanna@gmail.com','Society Manager',300,'2024-10-28','Closed'],
  ['Ivory Towers','Bengaluru','Nandini Shetty','9876543232','nandini.shetty@gmail.com','Treasurer',560,'2024-10-27','Converted'],
  ['Meadowbrook','Pune','Rahul Kulkarni','9876543233','rahul.kulkarni@gmail.com','President',205,'2024-10-26','Pending']
].map((row, index) => ({ id:index+1,society:row[0],city:row[1],contact:row[2],phone:row[3],email:row[4],designation:row[5],flats:row[6],submitted:row[7],status:row[8] }));

export const cities = ['Ahmedabad','Bengaluru','Chennai','Gurugram','Hyderabad','Jaipur','Kolkata','Mumbai','Noida','Pune'];
export const statuses = ['Pending','Contacted','Demo Scheduled','Proposal Shared','Converted','Closed'];
