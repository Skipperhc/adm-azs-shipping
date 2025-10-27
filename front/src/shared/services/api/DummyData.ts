import { FreteService, type IFrete } from "./fretes/FreteService";

export interface IDummyData {
    address: string,
    price: number,
    clientId: number,
    height?: number,
    width?: number,
    length?: number,
    weight?: number
}

export const preencherBanco = () => {
    dummyData.forEach(d => {
        FreteService.create(d).then(() => {
            console.log("UHUUUUU, criamo mais um")
        }).catch(e => console.log(e))
    })
}

const dummyData: IDummyData[] = [
    {
        address: "Kathleen Schaden Sr.",
        price: 530.0,
        clientId: 856,
        height: 993.0,
        width: 42.0,
        length: 946.0,
        weight: 100.0
    },
    {
        address: "Lewis Pollich",
        price: 607.0,
        clientId: 106,
        height: 632.0,
        width: 619.0,
        length: 764.0,
        weight: 36.0
    },
    {
        address: "Ramiro Goodwin",
        price: 562.0,
        clientId: 86,
        height: undefined,
        width: undefined,
        length: undefined,
        weight: undefined
    },
    {
        address: "Susan Wunsch",
        price: 974.0,
        clientId: 750,
        height: undefined,
        width: undefined,
        length: undefined,
        weight: undefined
    },
    {
        address: "Sean Parisian",
        price: 452.0,
        clientId: 975,
        height: undefined,
        width: undefined,
        length: undefined,
        weight: undefined
    },
    {
        address: "Dallas Hilll",
        price: 811.0,
        clientId: 515,
        height: 703.0,
        width: 674.0,
        length: 54.0,
        weight: undefined
    },
    {
        address: "Nadine Bahringer",
        price: 438.0,
        clientId: 245,
        height: undefined,
        width: undefined,
        length: undefined,
        weight: 468.0
    },
    {
        address: "Lillian Wiegand",
        price: 309.0,
        clientId: 877,
        height: undefined,
        width: undefined,
        length: undefined,
        weight: 963.0
    },
    {
        address: "Stephen Smitham I",
        price: 151.0,
        clientId: 873,
        height: 702.0,
        width: 529.0,
        length: 923.0,
        weight: 362.0
    },
    {
        address: "Myrtle Turcotte",
        price: 687.0,
        clientId: 936,
        height: 3.0,
        width: 838.0,
        length: 325.0,
        weight: 79.0
    },
    {
        address: "Shelly Gaylord",
        price: 499.0,
        clientId: 378,
        height: 441.0,
        width: 932.0,
        length: 206.0,
        weight: 817.0
    },
    {
        address: "Lorenzo Veum",
        price: 473.0,
        clientId: 228,
        height: 933.0,
        width: 968.0,
        length: 993.0,
        weight: 67.0
    },
    {
        address: "Leonard Trantow",
        price: 117.0,
        clientId: 355,
        height: 391.0,
        width: 148.0,
        length: 372.0,
        weight: 934.0
    },
    {
        address: "Carlton Rohan MD",
        price: 388.0,
        clientId: 811,
        height: 186.0,
        width: 247.0,
        length: 490.0,
        weight: 798.0
    },
    {
        address: "Karen Stark IV",
        price: 648.0,
        clientId: 646,
        height: 505.0,
        width: 260.0,
        length: 344.0,
        weight: 313.0
    },
    {
        address: "Brenda Stoltenberg",
        price: 630.0,
        clientId: 301,
        height: 289.0,
        width: 992.0,
        length: 931.0,
        weight: 824.0
    },
    {
        address: "Francisco Kertzmann",
        price: 59.0,
        clientId: 394,
        height: 767.0,
        width: 401.0,
        length: 253.0,
        weight: 850.0
    },
    {
        address: "Eva Kihn",
        price: 730.0,
        clientId: 595,
        height: 504.0,
        width: 259.0,
        length: 583.0,
        weight: 655.0
    },
    {
        address: "Miss Marianne Stanton",
        price: 564.0,
        clientId: 381,
        height: 303.0,
        width: 260.0,
        length: 284.0,
        weight: 137.0
    },
    {
        address: "Angel Kihn",
        price: 342.0,
        clientId: 489,
        height: 279.0,
        width: 279.0,
        length: 453.0,
        weight: 309.0
    },
    {
        address: "Carrie West Sr.",
        price: 293.0,
        clientId: 443,
        height: 171.0,
        width: 125.0,
        length: 623.0,
        weight: 322.0
    },
    {
        address: "Rodolfo O'Connell",
        price: 577.0,
        clientId: 506,
        height: 715.0,
        width: 666.0,
        length: 190.0,
        weight: 675.0
    },
    {
        address: "Edmond Beatty",
        price: 827.0,
        clientId: 923,
        height: 210.0,
        width: 617.0,
        length: 60.0,
        weight: 615.0
    },
    {
        address: "Mrs. Rudy Haag",
        price: 117.0,
        clientId: 254,
        height: 746.0,
        width: 587.0,
        length: 938.0,
        weight: 18.0
    },
    {
        address: "Lois Altenwerth",
        price: 497.0,
        clientId: 831,
        height: 547.0,
        width: 546.0,
        length: 239.0,
        weight: 542.0
    },
    {
        address: "Rosa Toy",
        price: 627.0,
        clientId: 265,
        height: 820.0,
        width: 151.0,
        length: 45.0,
        weight: 478.0
    },
    {
        address: "Mattie Klocko",
        price: 605.0,
        clientId: 340,
        height: 57.0,
        width: 999.0,
        length: 281.0,
        weight: 608.0
    },
    {
        address: "Barry Bogan",
        price: 687.0,
        clientId: 501,
        height: 379.0,
        width: 974.0,
        length: 744.0,
        weight: 596.0
    },
    {
        address: "Kathy Jakubowski",
        price: 815.0,
        clientId: 109,
        height: 728.0,
        width: 435.0,
        length: 621.0,
        weight: 278.0
    },
    {
        address: "Wesley Kertzmann",
        price: 212.0,
        clientId: 921,
        height: 226.0,
        width: 319.0,
        length: 514.0,
        weight: 37.0
    },
    {
        address: "Mrs. Kelley Lesch",
        price: 121.0,
        clientId: 556,
        height: 880.0,
        width: 553.0,
        length: 187.0,
        weight: 624.0
    },
    {
        address: "Mrs. Noah Nikolaus",
        price: 847.0,
        clientId: 118,
        height: 353.0,
        width: 849.0,
        length: 87.0,
        weight: 94.0
    },
    {
        address: "Charlotte Tremblay",
        price: 811.0,
        clientId: 622,
        height: 607.0,
        width: 515.0,
        length: 202.0,
        weight: 657.0
    },
    {
        address: "Randolph Bahringer",
        price: 671.0,
        clientId: 91,
        height: 205.0,
        width: 524.0,
        length: 501.0,
        weight: 499.0
    },
    {
        address: "Lynne Auer",
        price: 983.0,
        clientId: 237,
        height: 141.0,
        width: 140.0,
        length: 886.0,
        weight: 253.0
    },
    {
        address: "Geneva Botsford V",
        price: 387.0,
        clientId: 658,
        height: 20.0,
        width: 163.0,
        length: 23.0,
        weight: 262.0
    },
    {
        address: "Melinda Batz",
        price: 990.0,
        clientId: 290,
        height: 319.0,
        width: 611.0,
        length: 423.0,
        weight: 952.0
    },
    {
        address: "Belinda Cronin",
        price: 542.0,
        clientId: 980,
        height: 95.0,
        width: 342.0,
        length: 923.0,
        weight: 457.0
    },
    {
        address: "Billie Moore IV",
        price: 159.0,
        clientId: 135,
        height: 106.0,
        width: 985.0,
        length: 333.0,
        weight: 43.0
    },
    {
        address: "Lorenzo Nader",
        price: 40.0,
        clientId: 888,
        height: 180.0,
        width: 712.0,
        length: 577.0,
        weight: 268.0
    },
    {
        address: "Bryant Blanda",
        price: 404.0,
        clientId: 742,
        height: 858.0,
        width: 795.0,
        length: 761.0,
        weight: 896.0
    },
    {
        address: "Glenda Hackett Sr.",
        price: 718.0,
        clientId: 419,
        height: 650.0,
        width: 627.0,
        length: 497.0,
        weight: 313.0
    },
    {
        address: "Preston Nienow",
        price: 827.0,
        clientId: 898,
        height: 290.0,
        width: 444.0,
        length: 297.0,
        weight: 65.0
    },
    {
        address: "Lydia Kub",
        price: 599.0,
        clientId: 748,
        height: 518.0,
        width: 225.0,
        length: 273.0,
        weight: 304.0
    },
    {
        address: "Marguerite Boehm",
        price: 730.0,
        clientId: 272,
        height: 797.0,
        width: 824.0,
        length: 95.0,
        weight: 295.0
    },
    {
        address: "Jerald Stokes",
        price: 94.0,
        clientId: 941,
        height: 919.0,
        width: 782.0,
        length: 38.0,
        weight: 377.0
    },
    {
        address: "Marshall Carter",
        price: 445.0,
        clientId: 819,
        height: 149.0,
        width: 975.0,
        length: 844.0,
        weight: 619.0
    },
    {
        address: "Bert Johnston",
        price: 587.0,
        clientId: 546,
        height: 346.0,
        width: 1.0,
        length: 882.0,
        weight: 251.0
    },
    {
        address: "Melanie Wiza",
        price: 18.0,
        clientId: 302,
        height: 730.0,
        width: 141.0,
        length: 616.0,
        weight: 10.0
    },
    {
        address: "Stacy Schiller",
        price: 459.0,
        clientId: 644,
        height: 639.0,
        width: 882.0,
        length: 377.0,
        weight: 603.0
    }
]