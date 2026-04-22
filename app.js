class Shop {
    constructor() {
        this.mobiles = []
    }

    addmobiles(mobiles) {
        this.mobiles.push(...mobiles)
    }

    listallmobiles() {
        this.mobiles.forEach((mobile) => {
            mobile.printinfo()
        })
    }
}

class Mobile {
    constructor(name, brand, price, stock) {
        this.name = name
        this.brand = brand
        this.price = price
        this.stock = stock
        this.isSold = false
    }

    printinfo() {
        console.log(`${this.isSold ? "🔴 Sold" : "🟢 Available"} | ${this.brand} ${this.name} | ₹${this.price} | Stock: ${this.stock}`)
    }

    sellMobile() {
        if (this.stock > 0) {
            this.stock--
            if (this.stock === 0) {
                this.isSold = true
            }
        } else {
            console.log("Out of stock ❌")
        }
    }
}

let shop = new Shop()

let m1 = new Mobile("Galaxy S23", "Samsung", 70000, 2)
let m2 = new Mobile("iPhone 14", "Apple", 80000, 1)
let m3 = new Mobile("Nothing Phone 2", "Nothing", 45000, 3)

shop.addmobiles([m1, m2, m3])


m1.sellMobile()
m2.sellMobile()
m3.sellMobile()

shop.listallmobiles()