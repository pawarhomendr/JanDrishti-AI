import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta
import json
import os

np.random.seed(42)
random.seed(42)

DISTRICTS = [
    "Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain",
    "Sagar", "Rewa", "Satna", "Dewas", "Ratlam",
    "Shivpuri", "Vidisha", "Chhindwara", "Khargone", "Mandsaur"
]

DEPARTMENTS = {
    "Water Supply": ["Public Health Engineering (PHE)", "Municipal Corporation"],
    "Electricity": ["Madhya Pradesh Madhya Kshetra Vidyut Vitran Co.", "MP Poorv Kshetra Vidyut Vitran Co."],
    "Roads": ["Public Works Department (PWD)", "Municipal Corporation"],
    "Sanitation": ["Municipal Corporation", "Urban Administration"],
    "Pension": ["Social Justice Department", "District Treasury Office"],
    "Ration / PDS": ["Food and Civil Supplies Department", "District Supply Office"],
    "Land Records": ["Revenue Department", "Tehsildar Office"],
    "Health": ["Public Health and Family Welfare", "Civil Surgeon Office"],
    "Education": ["School Education Department", "District Education Office"]
}

CATEGORIES = list(DEPARTMENTS.keys())

def generate_grievances(n=550):
    grievances = []
    start_date = datetime.now() - timedelta(days=60)

    clusters = [
        {
            "id": "CLU-001",
            "title": "Repeated Drinking Water Interruptions",
            "dept": "Water Supply",
            "category": "Water Supply",
            "district": "Bhopal",
            "location": "Ward 12, Arera Colony",
            "count": 47,
            "desc_templates": [
                "Water supply has been completely cut off for the last 3 days in Ward 12 Arera Colony.",
                "No water in taps since morning. This is the 4th time this week in Arera Colony Ward 12.",
                "Low pressure water supply and dirty water coming from pipelines in Arera Colony.",
                "Pipeline leakage near main square of Arera Colony Ward 12 causing massive water wastage and no supply."
            ]
        },
        {
            "id": "CLU-002",
            "title": "Frequent Power Transformer Failures",
            "dept": "Electricity",
            "category": "Electricity",
            "district": "Indore",
            "location": "Scheme No. 54, Vijay Nagar",
            "count": 38,
            "desc_templates": [
                "Local transformer exploded in Scheme 54 Vijay Nagar, power cut for 18 hours.",
                "Voltage fluctuation damaging home appliances repeatedly in Vijay Nagar Scheme 54.",
                "Frequent power tripping every evening between 6 PM to 10 PM in Vijay Nagar.",
                "Transformer overloaded in sector B Vijay Nagar Indore, needs immediate replacement."
            ]
        },
        {
            "id": "CLU-003",
            "title": "Old Age Pension Disbursement Delays",
            "dept": "Pension",
            "category": "Pension",
            "district": "Gwalior",
            "location": "Lashkar Zone 3",
            "count": 31,
            "desc_templates": [
                "Old age pension not credited for the last 4 months in Lashkar Zone 3.",
                "Widow pension payment delayed despite submitting Aadhaar verification thrice.",
                "Bank passbook updated but pension amount Rs. 600 not received for Q3.",
                "Senior citizens forced to visit treasury office due to pending pension approvals in Gwalior."
            ]
        },
        {
            "id": "CLU-004",
            "title": "Severe Potholes and Waterlogging",
            "dept": "Roads",
            "category": "Roads",
            "district": "Jabalpur",
            "location": "Napier Town Main Road",
            "count": 29,
            "desc_templates": [
                "Deep potholes on Napier Town main road causing daily accidents during monsoon.",
                "Road caved in near intersection due to broken underground drainage pipe.",
                "Unpaved road digging left incomplete by contractor in Napier Town Jabalpur.",
                "Severe waterlogging and crater-sized potholes outside commercial complex Napier Town."
            ]
        },
        {
            "id": "CLU-005",
            "title": "Irregular Garbage Collection & Overflowing Drains",
            "dept": "Sanitation",
            "category": "Sanitation",
            "district": "Ujjain",
            "location": "Freeganj Area",
            "count": 26,
            "desc_templates": [
                "Municipal garbage collection vehicle has not visited Freeganj for 5 days.",
                "Open drainage choked with plastic waste causing foul smell and mosquito breeding in Freeganj.",
                "Stagnant sewage water overflowing onto walking pathways near Freeganj market.",
                "Garbage dump piling up at street corner with stray animals scattering waste."
            ]
        }
    ]

    id_counter = 1001

    for clu in clusters:
        for i in range(clu["count"]):
            days_offset = random.randint(0, 50)
            sub_date = start_date + timedelta(days=days_offset)
            template = random.choice(clu["desc_templates"])

            lang = random.choice(["English", "Hindi", "Hindi-English"])
            if lang == "Hindi":
                if "Water" in clu["category"]:
                    desc = f"अरैरा कॉलोनी वार्ड 12 में पिछले 3 दिनों से पानी की सप्लाई पूरी तरह ठप है। शिकायत {i+1}"
                elif "Electricity" in clu["category"]:
                    desc = f"विजय नगर योजना 54 में ट्रांसफार्मर खराब होने से बार-बार बिजली गुल हो रही है। शिकायत {i+1}"
                elif "Pension" in clu["category"]:
                    desc = f"lashkar zone 3 में पिछले 4 महीनों से वृद्धावस्था पेंशन बैंक खाते में नहीं आई है।"
                else:
                    desc = f"सड़क पर बड़े-बड़े गड्ढे हो गए हैं जिससे आवागमन में भारी परेशानी हो रही है। शिकायत {i+1}"
            elif lang == "Hindi-English":
                desc = f"Sir, {template} Please take urgent action in {clu['location']}."
            else:
                desc = template + f" (Ref ID: GR-{id_counter})"

            grievances.append({
                "grievance_id": f"GR-{id_counter}",
                "description": desc,
                "language": lang,
                "department": clu["dept"],
                "category": clu["category"],
                "district": clu["district"],
                "block_ward": clu["location"],
                "submission_date": sub_date.strftime("%Y-%m-%d"),
                "status": random.choice(["Resolved", "In Progress", "Pending Review", "Escalated"]),
                "repeat_indicator": True,
                "similarity_cluster": clu["id"],
                "complainant_id": f"CMP-{random.randint(10000, 99999)}"
            })
            id_counter += 1

    remaining = n - len(grievances)
    for i in range(remaining):
        cat = random.choice(CATEGORIES)
        dept = random.choice(DEPARTMENTS[cat])
        dist = random.choice(DISTRICTS)
        days_offset = random.randint(0, 60)
        sub_date = start_date + timedelta(days=days_offset)

        samples = [
            f"Requesting inspection for street light non-functional in {dist}.",
            f"Ration shop dealer not distributing full quota of wheat and rice in {dist}.",
            f"Primary school building roof leakage during rains in {dist} rural block.",
            f"Primary health center doctor absent during OPD hours in {dist}.",
            f"Land record mutation name correction pending at tehsil office for 2 months in {dist}."
        ]
        desc = random.choice(samples) + f" [ID:{id_counter}]"

        grievances.append({
            "grievance_id": f"GR-{id_counter}",
            "description": desc,
            "language": random.choice(["English", "Hindi"]),
            "department": dept,
            "category": cat,
            "district": dist,
            "block_ward": f"Block {random.randint(1, 5)}, {dist} Urban",
            "submission_date": sub_date.strftime("%Y-%m-%d"),
            "status": random.choice(["Resolved", "Pending", "In Progress"]),
            "repeat_indicator": False,
            "similarity_cluster": None,
            "complainant_id": f"CMP-{random.randint(10000, 99999)}"
        })
        id_counter += 1

    os.makedirs("data/synthetic", exist_ok=True)
    with open("data/synthetic/grievances.json", "w", encoding="utf-8") as f:
        json.dump(grievances, f, ensure_ascii=False, indent=2)

    print(f"Successfully generated {len(grievances)} synthetic grievances in data/synthetic/grievances.json")

if __name__ == "__main__":
    generate_grievances()
