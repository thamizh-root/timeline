export interface TimelineEvent {
  start_date: {
    year: string;
    month?: string;
    day?: string;
  };
  text: {
    headline: string;
    text: string;
  };
  media?: {
    url: string;
    caption?: string;
    credit?: string;
  };
}

export interface TimelineData {
  title?: {
    text: {
      headline: string;
      text: string;
    };
  };
  events: TimelineEvent[];
}

export const timelineData: TimelineData = {
  title: {
    text: {
      headline: "Indian Constitution & Polity Timeline",
      text: "<p>Key milestones in the evolution, adoption, and amendment of the Indian Constitution, specifically curated for TNPSC preparation.</p>"
    }
  },
  events: [
    {
      start_date: { year: "1789" },
      text: {
        headline: "French Revolution Slogans",
        text: "The slogans of Liberty, Equality, and Fraternity from the French Revolution (1789) were later emphasized in the Indian Preamble."
      }
    },
    {
      start_date: {
        year: "1921",
        month: "9",
        day: "16"
      },
      text: {
        headline: "First Communal G.O. in Madras",
        text: "The Justice Party government issued the first Communal Government Order to ensure reservations in government jobs."
      }
    },
    {
      start_date: {
        year: "1946",
        month: "12",
        day: "9"
      },
      text: {
        headline: "First Meeting of Constituent Assembly",
        text: "The Constituent Assembly met for the first time in New Delhi. Dr. Sachchidananda Sinha was the temporary president."
      }
    },
    {
      start_date: {
        year: "1947",
        month: "1",
        day: "22"
      },
      text: {
        headline: "Objective Resolution Adopted",
        text: "The 'Objective Resolution', drafted by Jawaharlal Nehru, was adopted by the Constituent Assembly, forming the basis of the Preamble."
      }
    },
    {
      start_date: {
        year: "1947",
        month: "8",
        day: "15"
      },
      text: {
        headline: "Indian Independence Act",
        text: "India gained independence from British rule. This marked the end of the British Raj and the beginning of a new era for India."
      }
    },
    {
      start_date: {
        year: "1949",
        month: "11",
        day: "26"
      },
      text: {
        headline: "Adoption of the Constitution",
        text: "The Constitution of India was finally adopted by the Constituent Assembly. It originally contained a Preamble, 22 parts, 395 Articles, and 8 Schedules."
      }
    },
    {
      start_date: {
        year: "1950",
        month: "1",
        day: "26"
      },
      text: {
        headline: "Constitution Comes into Force",
        text: "The Constitution of India came into effect, and India became a Republic. Dr. Rajendra Prasad took oath as the first President of India."
      }
    },
    {
      start_date: {
        year: "1951"
      },
      text: {
        headline: "First President's Rule Imposed",
        text: "President's Rule (State Emergency under Article 356) was imposed for the first time in India, in the state of Punjab."
      }
    },
    {
      start_date: {
        year: "1953",
        month: "10",
        day: "1"
      },
      text: {
        headline: "Creation of Andhra State",
        text: "The first linguistic state in India, Andhra State, was created following the death of Potti Sreeramulu."
      }
    },
    {
      start_date: {
        year: "1955"
      },
      text: {
        headline: "Citizenship Act Passed",
        text: "The primary Citizenship Act of 1955 was passed, detailing methods for acquisition (Birth, Descent, Registration, Naturalisation, Incorporation) and loss (Renunciation, Termination, Deprivation) of citizenship."
      }
    },
    {
      start_date: {
        year: "1956",
        month: "11",
        day: "1"
      },
      text: {
        headline: "States Reorganisation Act",
        text: "Reorganized the states of India based on language, following the recommendations of the States Reorganisation Commission (Fazl Ali Commission)."
      }
    },
    {
      start_date: {
        year: "1962"
      },
      text: {
        headline: "First National Emergency",
        text: "The first National Emergency (Article 352) was declared in India due to the Indo-China war."
      }
    },
    {
      start_date: {
        year: "1969"
      },
      text: {
        headline: "Rajamannar Committee Appointed",
        text: "The Tamil Nadu Government appointed the Dr. P.V. Rajamannar Committee to enquire into Centre-State relations."
      }
    },
    {
      start_date: {
        year: "1969",
        month: "1",
        day: "14"
      },
      text: {
        headline: "Madras State Renamed as Tamil Nadu",
        text: "Through the efforts of C.N. Annadurai, Madras State was officially renamed Tamil Nadu."
      }
    },
    {
      start_date: {
        year: "1971"
      },
      text: {
        headline: "Second National Emergency",
        text: "The second National Emergency was declared during the Indo-Pakistan war."
      }
    },
    {
      start_date: {
        year: "1975"
      },
      text: {
        headline: "Third National Emergency",
        text: "The third National Emergency was declared on grounds of 'internal disturbance'."
      }
    },
    {
      start_date: {
        year: "1976"
      },
      text: {
        headline: "42nd Amendment - 'Mini Constitution'",
        text: "The 42nd Amendment Act added 'Socialist, Secular, and Integrity' to the Preamble, included Fundamental Duties (Part IVA), and transferred five subjects to the Concurrent List."
      }
    },
    {
      start_date: {
        year: "1978"
      },
      text: {
        headline: "44th Amendment - Right to Property",
        text: "The 44th Amendment Act deleted the Right to Property as a Fundamental Right (Article 31) and made it a legal right under Article 300-A."
      }
    },
    {
      start_date: {
        year: "1983"
      },
      text: {
        headline: "Sarkaria Commission Appointed",
        text: "The Sarkaria Commission was appointed by the central government to enquire into Centre-State relations."
      }
    },
    {
      start_date: {
        year: "1992",
        month: "12",
        day: "22"
      },
      text: {
        headline: "73rd and 74th Amendment Acts",
        text: "The 73rd and 74th Constitutional Amendment Acts were passed, giving constitutional status to Panchayati Raj and Urban Local Bodies."
      }
    },
    {
      start_date: {
        year: "2000"
      },
      text: {
        headline: "Venkatachaliah Commission",
        text: "The National Commission to Review the Working of the Constitution was set up, headed by M.N. Venkatachaliah."
      }
    },
    {
      start_date: {
        year: "2002"
      },
      text: {
        headline: "86th Amendment Act",
        text: "Provided the Right to Elementary Education (Article 21A) and added the 11th Fundamental Duty regarding education for children aged 6-14."
      }
    },
    {
      start_date: {
        year: "2004"
      },
      text: {
        headline: "Classical Languages Category Created",
        text: "The Government of India created the 'Classical Languages' category. Tamil was the first language to be granted this status."
      }
    },
    {
      start_date: {
        year: "2005"
      },
      text: {
        headline: "Sanskrit Granted Classical Status",
        text: "Sanskrit was recognized as a Classical Language."
      }
    },
    {
      start_date: {
        year: "2007"
      },
      text: {
        headline: "Punchchi Commission Appointed",
        text: "A commission headed by M.M. Punchchi was set up to look at Centre-State roles and responsibilities."
      }
    },
    {
      start_date: {
        year: "2008"
      },
      text: {
        headline: "Telugu and Kannada Classical Status",
        text: "Both Telugu and Kannada were granted Classical Language status."
      }
    },
    {
      start_date: {
        year: "2013"
      },
      text: {
        headline: "Malayalam Granted Classical Status",
        text: "Malayalam was recognized as a Classical Language."
      }
    },
    {
      start_date: {
        year: "2014"
      },
      text: {
        headline: "Odia Granted Classical Status",
        text: "Odia was the sixth language to be granted Classical Language status."
      }
    }
  ]
};
