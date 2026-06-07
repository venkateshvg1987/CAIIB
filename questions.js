const mockQuestionsData = {
    "ABM": [
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q1) Under the Central Limit Theorem, what distribution does the sample mean approach as sample size increases?",
            "options": [
                {
                    "text": "Skewed Distribution",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Poisson Distribution",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Normal Distribution",
                    "score": 10,
                    "feedback": "CLT states that sample means approach a normal distribution as sample size grows."
                },
                {
                    "text": "Binomial Distribution",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q2) Calculate the standard error of the mean for a population with standard deviation of Rs. 11 and sample size of 65.",
            "options": [
                {
                    "text": "Rs. 0.169",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 1.364",
                    "score": 10,
                    "feedback": "SE = 11 / sqrt(65)."
                },
                {
                    "text": "Rs. 88.685",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 0.965",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q3) Which sampling technique divides a heterogeneous population into homogeneous subgroups (strata) before random sampling?",
            "options": [
                {
                    "text": "Convenience Sampling",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Systematic Sampling",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Cluster Sampling",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Stratified Random Sampling",
                    "score": 10,
                    "feedback": "Stratified sampling ensures balanced representation of subgroups."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q4) In Linear Programming, the geometric space containing all points that satisfy all constraints simultaneously is the:",
            "options": [
                {
                    "text": "Feasible region",
                    "score": 10,
                    "feedback": "Feasible region satisfies all constraint inequalities."
                },
                {
                    "text": "Non-negativity quadrant",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Optimal boundary",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Solution set",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q5) Which time series component represents long-term, gradual movements over a long period (e.g., decades)?",
            "options": [
                {
                    "text": "Cyclical Fluctuation",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Seasonal Variation",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Irregular Fluctuation",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Secular Trend",
                    "score": 10,
                    "feedback": "Secular trend represents the long-term direction of the series."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q6) A regression equation is Y = INTERCEPT + SLOPE * X. If X increases by 10 units, what is the expected change in Y?",
            "options": [
                {
                    "text": "CALC_REG",
                    "score": 10,
                    "feedback": "Change in Y = Slope * Change in X."
                },
                {
                    "text": "CALC_R1",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "CALC_R2",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "CALC_R3",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q7) Which index number is calculated using current year quantities as weights?",
            "options": [
                {
                    "text": "Paasche's Index",
                    "score": 10,
                    "feedback": "Paasche's Index uses current year quantities (qn) as weights."
                },
                {
                    "text": "Laspeyres' Index",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Fisher's Ideal Index",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Marshall-Edgeworth Index",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q8) Which probability sampling method involves selecting every k-th element from a listed population sequence?",
            "options": [
                {
                    "text": "Cluster Sampling",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Simple Random Sampling",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Quota Sampling",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Systematic Sampling",
                    "score": 10,
                    "feedback": "Systematic sampling selects every k-th element where k = N/n."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q9) In simulation modeling, what is the primary role of the Monte Carlo method?",
            "options": [
                {
                    "text": "To eliminate standard errors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "To calculate exact regression intercepts",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "To automate SLR compliance auditing",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "To model systems with probabilistic inputs by generating random numbers",
                    "score": 10,
                    "feedback": "Monte Carlo uses random numbers to simulate probabilistic outcomes."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q10) What does a correlation coefficient of -0.92 indicate?",
            "options": [
                {
                    "text": "A strong negative linear relationship",
                    "score": 10,
                    "feedback": "Close to -1 indicates a strong negative correlation."
                },
                {
                    "text": "A weak positive relationship",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "A calculation error",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "No relationship between the variables",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q11) Which estimator quality states that as the sample size increases, the estimator converges to the true population parameter?",
            "options": [
                {
                    "text": "Efficiency",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unbiasedness",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Sufficiency",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Consistency",
                    "score": 10,
                    "feedback": "A consistent estimator approaches the population parameter as n increases."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q12) Type I error in statistical hypothesis testing is defined as:",
            "options": [
                {
                    "text": "Accepting a false null hypothesis",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Accepting a true null hypothesis",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rejecting a true null hypothesis",
                    "score": 10,
                    "feedback": "Type I error (alpha) is rejecting the null hypothesis when it is true."
                },
                {
                    "text": "Rejecting a false null hypothesis",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q13) For a normal distribution, what percentage of values lie within plus or minus 1 standard deviation of the mean?",
            "options": [
                {
                    "text": "99.73%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "95.45%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "50.00%",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "68.27%",
                    "score": 10,
                    "feedback": "Approximately 68.27% of observations fall within +/- 1 SD of the mean in a normal curve."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q14) In time series, regular fluctuations repeating within a period of one year due to weather or customs are:",
            "options": [
                {
                    "text": "Cyclical Variations",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Seasonal Variations",
                    "score": 10,
                    "feedback": "Seasonal variations repeat within a year."
                },
                {
                    "text": "Trend Movements",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Irregular Movements",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q15) The probability of rolling a sum of 11 with two standard six-sided dice is:",
            "options": [
                {
                    "text": "4/36",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "3/36",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "1/36",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "2/36 or 1/18",
                    "score": 10,
                    "feedback": "The combinations for 11 are (5,6) and (6,5) - 2 outcomes out of 36."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q16) If the correlation coefficient between X and Y is +0.85, the coefficient of determination is:",
            "options": [
                {
                    "text": "92.20%",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "15.00%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "85.00%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "72.25%",
                    "score": 10,
                    "feedback": "Coefficient of determination is r^2 = 0.85 * 0.85 = 0.7225 or 72.25%."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q17) Which of the following is NOT a probability sampling method?",
            "options": [
                {
                    "text": "Quota Sampling",
                    "score": 10,
                    "feedback": "Quota sampling is a non-probability sampling method."
                },
                {
                    "text": "Simple Random Sampling",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Systematic Sampling",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Stratified Sampling",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q18) The geometric mean of Laspeyres' and Paasche's index numbers is known as:",
            "options": [
                {
                    "text": "Kelly's Index",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Bowley's Index",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Sauerbeck's Index",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Fisher's Ideal Index",
                    "score": 10,
                    "feedback": "Fisher's Index is the square root of (Laspeyres * Paasche)."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q19) In regression analysis, the coefficient of determination (R-squared) measures:",
            "options": [
                {
                    "text": "The standard error of the estimate",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The proportion of variance in the dependent variable explained by the independent variable",
                    "score": 10,
                    "feedback": "R-squared measures the goodness of fit of the regression line."
                },
                {
                    "text": "The absolute slope of the regression line",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The statistical significance of the intercept",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q20) Type II error in statistical hypothesis testing is defined as:",
            "options": [
                {
                    "text": "Rejecting a false null hypothesis",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Accepting a false null hypothesis",
                    "score": 10,
                    "feedback": "Type II error (beta) is failing to reject a false null hypothesis."
                },
                {
                    "text": "Rejecting a true null hypothesis",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Accepting a true null hypothesis",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q21) If the probability of occurrence of event A is 0.4 and event B is 0.5, and they are independent, what is P(A and B)?",
            "options": [
                {
                    "text": "0.50",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "0.10",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "0.90",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "0.20",
                    "score": 10,
                    "feedback": "For independent events, P(A and B) = P(A) * P(B) = 0.4 * 0.5 = 0.20."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q22) A dummy variable is used in regression analysis to represent:",
            "options": [
                {
                    "text": "Qualitative attributes or categorical data",
                    "score": 10,
                    "feedback": "Dummy variables take values of 0 or 1 to code qualitative factors."
                },
                {
                    "text": "Missing numeric values",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Non-linear standard deviations",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Sample size constraints",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q23) The probability of drawing a Queen or a Heart from a standard deck of 52 cards is:",
            "options": [
                {
                    "text": "4/52",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "13/52",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "17/52",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "16/52",
                    "score": 10,
                    "feedback": "P(Queen or Heart) = P(Queen) + P(Heart) - P(Queen of Hearts) = 4/52 + 13/52 - 1/52 = 16/52."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q24) In statistics, the difference between the sample statistic and the true population parameter is called:",
            "options": [
                {
                    "text": "Measurement Bias",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Sampling Error",
                    "score": 10,
                    "feedback": "Sampling error occurs due to studying a sample instead of the whole population."
                },
                {
                    "text": "Standard Deviation",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Non-sampling Error",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABM - Module A] (Q25) Which estimation property requires the expected value of the estimator to equal the true parameter?",
            "options": [
                {
                    "text": "Unbiasedness",
                    "score": 10,
                    "feedback": "An unbiased estimator's mean equals the population parameter."
                },
                {
                    "text": "Efficiency",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Consistency",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Sufficiency",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q1) According to Herzberg's Two-Factor theory, which of the following is classified as a Hygiene factor?",
            "options": [
                {
                    "text": "Company Policy and Salary",
                    "score": 10,
                    "feedback": "Hygiene factors prevent dissatisfaction; motivators (growth, responsibility, recognition) drive satisfaction."
                },
                {
                    "text": "Work Interest",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Recognition",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Responsibility",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q2) Under the Thomas-Kilmann conflict mode, high assertiveness and low cooperativeness represents:",
            "options": [
                {
                    "text": "Avoiding",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Accommodating",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Collaborating",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Competing",
                    "score": 10,
                    "feedback": "Competing is assertive and uncooperative."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q3) What is the primary role of a '360-degree performance appraisal' system?",
            "options": [
                {
                    "text": "Gathering performance feedback from supervisors, peers, subordinates, and self",
                    "score": 10,
                    "feedback": "360-degree appraisal gathers feedback from all angles."
                },
                {
                    "text": "Auditing branch accounting books",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ranking employees on a bell-curve",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Conducting customer experience satisfaction audits",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q4) Which of the following describes McGregor's 'Theory Y' assumption?",
            "options": [
                {
                    "text": "Employees are self-motivated, creative, and seek responsibility",
                    "score": 10,
                    "feedback": "Theory Y assumes workers are naturally motivated."
                },
                {
                    "text": "Employees are lazy, dislike work, and require close supervision",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Employees only work for financial rewards",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Employees require military discipline",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q5) In organizational design, 'Span of Control' refers to:",
            "options": [
                {
                    "text": "The number of subordinates reporting directly to a single manager",
                    "score": 10,
                    "feedback": "Span of control is the manager-to-subordinate ratio."
                },
                {
                    "text": "The vertical hierarchy levels of the bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The geographical spread of the branches",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The credit approval limit of the manager",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q6) Which of the following is NOT one of Maslow's hierarchy of needs?",
            "options": [
                {
                    "text": "Self-Actualization Needs",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Physiological Needs",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Hygiene Needs",
                    "score": 10,
                    "feedback": "Hygiene needs is from Herzberg, not Maslow."
                },
                {
                    "text": "Social Needs",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q7) The process of teaching employees the skills and knowledge needed to perform their current job is:",
            "options": [
                {
                    "text": "Development",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Training",
                    "score": 10,
                    "feedback": "Training is job-specific and short-term; development is long-term career-oriented."
                },
                {
                    "text": "Education",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Appraisal",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q8) Which of the following is a primary objective of Job Evaluation?",
            "options": [
                {
                    "text": "Creating employee hybrid schedules",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Screening prospective candidates",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rating individual performance levels",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Determining the relative worth of different jobs to set fair compensation",
                    "score": 10,
                    "feedback": "Job evaluation determines job value to establish wage structures."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q9) Under Vroom's Expectancy Theory, motivation is a product of:",
            "options": [
                {
                    "text": "Hygiene and Motivators",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Need for Achievement and Power",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Expectancy, Instrumentality, and Valence",
                    "score": 10,
                    "feedback": "Motivation = E * I * V."
                },
                {
                    "text": "Reward and Punishment",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q10) In communication, the process of converting a message into symbolic form is called:",
            "options": [
                {
                    "text": "Decoding",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Transmission",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Feedback",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Encoding",
                    "score": 10,
                    "feedback": "Encoding converts ideas into messages."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q11) Which leadership style involves the leader making all decisions without consulting subordinates?",
            "options": [
                {
                    "text": "Transformational",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Laissez-faire",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Democratic",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Autocratic",
                    "score": 10,
                    "feedback": "Autocratic leaders make decisions unilaterally."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q12) An organizational culture characterized by high flexibility and internal focus is called a:",
            "options": [
                {
                    "text": "Adhocracy Culture",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Clan Culture",
                    "score": 10,
                    "feedback": "Clan culture focuses on internal maintenance with flexibility, concern for people, and sensitivity."
                },
                {
                    "text": "Hierarchical Culture",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Market Culture",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q13) The psychological contract refers to:",
            "options": [
                {
                    "text": "Unwritten mutual expectations between an employee and the organization",
                    "score": 10,
                    "feedback": "Psychological contracts are subjective, unwritten expectations."
                },
                {
                    "text": "The signed employment agreement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The POSH guidelines document",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The collective bargaining agreement",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q14) Which of the following describes the 'Halo Effect' in performance appraisal?",
            "options": [
                {
                    "text": "Allowing one outstanding trait to influence the overall evaluation of an individual",
                    "score": 10,
                    "feedback": "Halo effect is when one positive attribute skews the entire appraisal."
                },
                {
                    "text": "Rating all employees as average",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Comparing employees against each other",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Focusing only on recent events",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q15) The systematic process of identifying, measuring, and developing the performance of individuals and teams is:",
            "options": [
                {
                    "text": "Performance Management",
                    "score": 10,
                    "feedback": "Performance management is the comprehensive, ongoing process."
                },
                {
                    "text": "Performance Appraisal",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Human Resource Planning",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Job Design",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q16) Which of the following is a career development stage characterized by stabilizing and consolidating one's position?",
            "options": [
                {
                    "text": "Decline Stage",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Establishment Stage",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Maintenance Stage",
                    "score": 10,
                    "feedback": "Maintenance is maintaining security and status in one's career."
                },
                {
                    "text": "Exploration Stage",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q17) Under the Thomas-Kilmann conflict mode, high cooperativeness and low assertiveness represents:",
            "options": [
                {
                    "text": "Collaborating",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Avoiding",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Competing",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Accommodating",
                    "score": 10,
                    "feedback": "Accommodating prioritizes others' concerns over one's own."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q18) What is the primary focus of 'Human Resource Planning' (HRP)?",
            "options": [
                {
                    "text": "Ensuring the right number and kind of people are available at the right time",
                    "score": 10,
                    "feedback": "HRP matches labor supply with demand."
                },
                {
                    "text": "Calculating the bank's payroll tax liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Conducting training sessions",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Designing office seating arrangements",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q19) The degree to which an employee identifies with the organization and is committed to its goals is:",
            "options": [
                {
                    "text": "Organizational Commitment",
                    "score": 10,
                    "feedback": "Organizational commitment represents the bond with the institution."
                },
                {
                    "text": "Job Satisfaction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Job Involvement",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Employee Engagement",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q20) Which of the following is a barrier to effective communication representing jargon or vocabulary differences?",
            "options": [
                {
                    "text": "Physical Barrier",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Organizational Barrier",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Semantic Barrier",
                    "score": 10,
                    "feedback": "Semantic barriers arise from language and word meaning differences."
                },
                {
                    "text": "Psychological Barrier",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q21) In training, what does 'On-the-job training' (OJT) involve?",
            "options": [
                {
                    "text": "Learning the job by performing it in the actual workplace under supervision",
                    "score": 10,
                    "feedback": "OJT takes place at the actual workstation."
                },
                {
                    "text": "Attending external university lectures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Completing digital modules at home",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Participating in simulation roleplays",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q22) According to Alderfer's ERG theory, the three categories of core needs are:",
            "options": [
                {
                    "text": "Existence, Relatedness, and Growth",
                    "score": 10,
                    "feedback": "ERG stands for Existence, Relatedness, and Growth."
                },
                {
                    "text": "Esteem, Respect, and Governance",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Equity, Reward, and Goals",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Energy, Relations, and Work",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q23) The tendency of appraisers to rate all employees near the center of the scale is known as:",
            "options": [
                {
                    "text": "Recency Error",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Severity Error",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Leniency Error",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Central Tendency Error",
                    "score": 10,
                    "feedback": "Central tendency avoids high/low ratings, marking everyone average."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q24) Which of the following represents 'Knowledge Management' in banks?",
            "options": [
                {
                    "text": "Ensuring employee credentials verification",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Restricting data access to the Board only",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Locking study materials in physical vaults",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Systematic capturing, storing, and sharing of organizational insights and information",
                    "score": 10,
                    "feedback": "Knowledge management treats institutional knowledge as an asset."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABM - Module B] (Q25) The form of learning where behavior is modified by its consequences (rewards/punishments) is:",
            "options": [
                {
                    "text": "Social Learning",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Classical Conditioning",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Operant Conditioning",
                    "score": 10,
                    "feedback": "Operant conditioning (Skinner) uses reinforcement to shape behavior."
                },
                {
                    "text": "Cognitive Learning",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q1) In working capital financing, the Net Working Capital (NWC) is calculated as:",
            "options": [
                {
                    "text": "Net Profit + Depreciation",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Current Assets - Current Liabilities",
                    "score": 10,
                    "feedback": "NWC represents short-term liquidity, Current Assets minus Current Liabilities."
                },
                {
                    "text": "Total Assets - Total Liabilities",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Long Term Funds - Fixed Assets",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q2) Under the Tandon Committee Method 1 of working capital limit, the borrower must contribute what percentage of the Working Capital Gap?",
            "options": [
                {
                    "text": "15%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "25%",
                    "score": 10,
                    "feedback": "Method 1 requires a 25% borrower contribution from long-term sources."
                },
                {
                    "text": "40%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "50%",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q3) What is the primary indicator used to assess the debt-servicing capability of a borrower for a long-term project loan?",
            "options": [
                {
                    "text": "Interest Coverage Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Debt Service Coverage Ratio (DSCR)",
                    "score": 10,
                    "feedback": "DSCR measures the cash available to pay debt interest and principal."
                },
                {
                    "text": "Current Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Debt-Equity Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q4) A company has Current Assets of Rs. 345 lakh and Current Liabilities of Rs. 165 lakh. What is the Current Ratio?",
            "options": [
                {
                    "text": "2.09:1 and Rs. 180 lakh",
                    "score": 10,
                    "feedback": "Current Ratio = Current Assets / Current Liabilities."
                },
                {
                    "text": "2.09:1 and Rs. 345 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "1.00:1 and Rs. 165 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "0.50:1 and Rs. 0 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q5) Under the Insolvency and Bankruptcy Code (IBC), what is the maximum time limit for completing the Corporate Insolvency Resolution Process (CIRP)?",
            "options": [
                {
                    "text": "330 days (including extensions and legal processes)",
                    "score": 10,
                    "feedback": "The outer limit under IBC including legal proceedings is 330 days."
                },
                {
                    "text": "365 days",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "180 days",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "270 days",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q6) Which credit appraisal aspect assesses the borrower's market demand, competitive position, and industry growth prospects?",
            "options": [
                {
                    "text": "Management Appraisal",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Technical & Commercial Viability",
                    "score": 10,
                    "feedback": "Commercial viability evaluates market potential and demand forecasts."
                },
                {
                    "text": "Regulatory Appraisal",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Financial Appraisal",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q7) In credit analysis, what does a high Debt-to-Equity ratio indicate?",
            "options": [
                {
                    "text": "Low interest expense liabilities",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "High leverage and higher financial risk for lenders",
                    "score": 10,
                    "feedback": "High debt-equity indicates substantial debt relative to equity, increasing financial risk."
                },
                {
                    "text": "Excellent short-term liquidity",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "High profitability and profit margin",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q8) What is the purpose of 'Credit Monitoring' in banks?",
            "options": [
                {
                    "text": "To ensure timely interest payments, track end-use of funds, and identify early warning signs of distress",
                    "score": 10,
                    "feedback": "Credit monitoring tracks loan health post-disbursement."
                },
                {
                    "text": "To appraisal new home loan files",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "To write off bad loans",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "To hire external recovery agents",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q9) Under the RBI framework, an asset is classified as non-performing (NPA) if interest or principal is overdue for more than:",
            "options": [
                {
                    "text": "180 days",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "120 days",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "60 days",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "90 days",
                    "score": 10,
                    "feedback": "The standard commercial bank overdue threshold for NPA is 90 days."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q10) What does the 'DSCR' formula represent in loan appraisal?",
            "options": [
                {
                    "text": "(Net Profit + Depreciation + Interest) / (Interest + Principal Repayment)",
                    "score": 10,
                    "feedback": "DSCR is cash flow available for debt service divided by debt service requirements."
                },
                {
                    "text": "Operating Profit / Interest Expense",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Current Assets / Current Liabilities",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Total Debt / Shareholders Equity",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q11) The contribution of the Tandon Committee Method 2 requires the borrower to contribute 25% of:",
            "options": [
                {
                    "text": "Projected Sales Turnover",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Working Capital Gap",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Total Liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Total Current Assets",
                    "score": 10,
                    "feedback": "Method 2 requires the borrower to fund 25% of total current assets from long-term sources."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q12) Which of the following is an early warning signal of potential default in a corporate borrower?",
            "options": [
                {
                    "text": "An upgrade in credit rating by an external agency",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Upgrading the company's accounting software",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Frequent bouncing of cheques and delay in filing stock statements",
                    "score": 10,
                    "feedback": "Cheque bouncing indicates cash flow distress and is a key early warning sign."
                },
                {
                    "text": "An increase in cash deposits at bank branches",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q13) The ratio that measures the capability of the firm to meet its interest commitments out of operating profits is:",
            "options": [
                {
                    "text": "Asset Turnover Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Current Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Debt Service Coverage Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Interest Coverage Ratio",
                    "score": 10,
                    "feedback": "Interest Coverage = EBIT / Interest Expense."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q14) In project finance, 'Sensitivity Analysis' is used to:",
            "options": [
                {
                    "text": "Test how project viability changes with shifts in key variables like cost or sales price",
                    "score": 10,
                    "feedback": "Sensitivity analysis measures risk impact from variable shifts."
                },
                {
                    "text": "Calculate the exact current ratio of the firm",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Establish the credit rating grade",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Audit the compliance processes of the borrower",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q15) A loan for which the repayment period exceeds 3 to 7 years is classified as a:",
            "options": [
                {
                    "text": "Term Loan",
                    "score": 10,
                    "feedback": "Term loans finance capital expenditures and have long-term tenors."
                },
                {
                    "text": "Cash Credit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Working Capital Demand Loan",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Overdraft",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q16) Under the IBC, the committee of creditors (CoC) must approve a resolution plan by a vote of:",
            "options": [
                {
                    "text": "66% or more of voting share",
                    "score": 10,
                    "feedback": "IBC requires a 66% majority vote of the CoC for approving key decisions."
                },
                {
                    "text": "50% or more of voting share",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "75% or more of voting share",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "100% of voting share",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q17) Which ratio is a strict measure of immediate liquidity, excluding inventory from current assets?",
            "options": [
                {
                    "text": "Quick Ratio / Acid Test Ratio",
                    "score": 10,
                    "feedback": "Quick Ratio = (Current Assets - Inventory) / Current Liabilities."
                },
                {
                    "text": "Current Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Inventory Turnover Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Solvency Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q18) What does a Debt Service Coverage Ratio (DSCR) of less than 1.0 indicate?",
            "options": [
                {
                    "text": "The company has zero debt liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The borrower's cash flow is insufficient to cover debt service obligations",
                    "score": 10,
                    "feedback": "DSCR < 1.0 means net operating income doesn't cover interest and principal."
                },
                {
                    "text": "The interest coverage is excellent",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The borrower has surplus cash flow for expansion",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q19) Which working capital assessment method is suitable for small borrowers up to a limit of Rs. 5 Crore, based on projected turnover?",
            "options": [
                {
                    "text": "MPBF Method 2",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Nayak Committee Method (Turnover Method)",
                    "score": 10,
                    "feedback": "Nayak Committee recommends 20% of projected turnover as bank finance for small businesses."
                },
                {
                    "text": "Tandon Committee Method 1",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Cash Budget Method",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q20) What represents 'End-use verification' in bank credit audits?",
            "options": [
                {
                    "text": "Updating the customer's KYC details",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Verifying that the disbursed loan funds were utilized strictly for the sanctioned purpose",
                    "score": 10,
                    "feedback": "End-use verification prevents diversion of funds."
                },
                {
                    "text": "Closing the customer's savings account",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Auditing branch officer salaries",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q21) Which document contains details of the credit terms, covenants, repayment schedule, and interest rates agreed between bank and borrower?",
            "options": [
                {
                    "text": "Sanction Letter / Loan Agreement",
                    "score": 10,
                    "feedback": "The loan agreement binds both parties to the sanctioned credit terms."
                },
                {
                    "text": "Stock Statement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Credit Report",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Balance Sheet",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q22) A corporate borrower has Current Assets of Rs. 500 lakh and Current Liabilities of Rs. 250 lakh. What is the Net Working Capital?",
            "options": [
                {
                    "text": "Rs. 0 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 750 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 500 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 250 lakh",
                    "score": 10,
                    "feedback": "NWC = CA - CL = 500 - 250 = 250 lakh."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q23) Which collateral security type involves the bank taking constructive possession of moving goods/stocks while ownership remains with the borrower?",
            "options": [
                {
                    "text": "Pledge",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Mortgage",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Hypothecation",
                    "score": 10,
                    "feedback": "Hypothecation gives charge over moving assets where possession stays with the borrower."
                },
                {
                    "text": "Lien",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q24) The mechanism of restructuring corporate debts outside legal insolvency courts by mutual agreement of lenders is:",
            "options": [
                {
                    "text": "Prudential Framework for Resolution of Stressed Assets (RBI)",
                    "score": 10,
                    "feedback": "The RBI Prudential Framework outlines out-of-court restructuring mechanisms."
                },
                {
                    "text": "Bankruptcy Proceedings",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "SARFAESI Enforcement",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Corporate Insolvency Resolution Process",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABM - Module C] (Q25) What is the provisioning rate for a doubtful asset in the D1 category (doubtful up to 1 year) for the secured portion?",
            "options": [
                {
                    "text": "25%",
                    "score": 10,
                    "feedback": "Secured doubtful provisioning rates: D1 (up to 1 yr) is 25%, D2 (1-3 yrs) is 40%, D3 (over 3 yrs) is 100%."
                },
                {
                    "text": "100%",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "15%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "40%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q1) The responsibility for establishing a compliance culture and policy in commercial banks lies with:",
            "options": [
                {
                    "text": "The Head of Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The Managing Director exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The Chief Compliance Officer",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The Board of Directors",
                    "score": 10,
                    "feedback": "The Board of Directors approves the compliance policy and oversees implementation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q2) In corporate governance, what does the 'Three Lines of Defense' model represent in risk management?",
            "options": [
                {
                    "text": "RBI, Board of Directors, and General Public",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Front Office, Mid Office, and Back Office",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Business Operations (1st), Risk & Compliance (2nd), and Internal Audit (3rd)",
                    "score": 10,
                    "feedback": "First line owns risk, second line oversees, third line provides independent assurance."
                },
                {
                    "text": "Credit, Market, and Operational Risk teams",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q3) Whistleblower policies in banks are designed to:",
            "options": [
                {
                    "text": "Protect employees who report illegal or unethical behavior from retaliation",
                    "score": 10,
                    "feedback": "Whistleblower frameworks ensure safe reporting channels for employees."
                },
                {
                    "text": "Automate branch customer queues",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Publish bank interest rates in newspapers",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Monitor customer ATM card transactions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q4) The compliance audit function provides independent assurance on compliance to:",
            "options": [
                {
                    "text": "The branch managers",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The Chief Compliance Officer",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The Managing Director & CEO",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "Compliance audit reports directly to the Audit Committee of the Board."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q5) Under RBI corporate governance rules, what is the maximum age limit for a non-executive director on the board of a bank?",
            "options": [
                {
                    "text": "65 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "75 years",
                    "score": 10,
                    "feedback": "RBI guidelines cap the age of non-executive bank directors at 75 years."
                },
                {
                    "text": "80 years",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "70 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q6) Which of the following is a key component of a bank's GRC system?",
            "options": [
                {
                    "text": "Branch counter cash transactions",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Human resource recruitment profiles",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Risk identification, compliance monitoring, and governance reporting",
                    "score": 10,
                    "feedback": "GRC integrates governance, risk, and regulatory compliance."
                },
                {
                    "text": "Online customer advertising",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q7) The Chief Compliance Officer (CCO) in commercial banks must be appointed for a minimum tenure of:",
            "options": [
                {
                    "text": "5 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "2 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "3 years",
                    "score": 10,
                    "feedback": "RBI guidelines specify a minimum tenure of 3 years for the CCO to ensure continuity and independence."
                },
                {
                    "text": "1 year",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q8) Which committee is responsible for reviewing and resolving issues related to employee grievances and corporate ethics at the board level?",
            "options": [
                {
                    "text": "Nomination and Remuneration Committee / Board Ethics Committee",
                    "score": 10,
                    "feedback": "Ethics and board composition fall under Nomination & Remuneration/Ethics Committee."
                },
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Risk Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Credit Sanctioning Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q9) In public sector banks, who conducts investigation into allegations of corruption against senior officials?",
            "options": [
                {
                    "text": "Vigilance Officer of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Central Vigilance Commission (CVC) / Central Bureau of Investigation (CBI)",
                    "score": 10,
                    "feedback": "CVC and CBI handle vigilance and corruption checks for senior officers."
                },
                {
                    "text": "RBI Supervision Department",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q10) What represents 'Compliance Risk' in commercial banking?",
            "options": [
                {
                    "text": "The risk of legal or regulatory sanctions, financial loss, or reputation damage due to failure to comply with laws",
                    "score": 10,
                    "feedback": "Compliance risk is the consequence of failing to adhere to regulatory mandates."
                },
                {
                    "text": "The risk of borrower default",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The risk of staff turnover",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The risk of capital inadequacy in treasury trading",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q11) Which report must banks submit periodically to the RBI to confirm compliance with regulatory guidelines?",
            "options": [
                {
                    "text": "Compliance Certificate / Compliance Returns",
                    "score": 10,
                    "feedback": "Banks submit compliance certificates confirming adherence to RBI guidelines."
                },
                {
                    "text": "Stock Statement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Credit Bureau Ledger",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Annual General Report",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q12) The independent evaluation of a bank's compliance with laws, regulations, and internal codes is called:",
            "options": [
                {
                    "text": "Concurrent Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Compliance Audit",
                    "score": 10,
                    "feedback": "Compliance audit focuses on regulatory and legislative conformity."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Vigilance Inspection",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q13) Under RBI guidelines, the CCO's performance is reviewed annually by:",
            "options": [
                {
                    "text": "The Chief Financial Officer",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The Board of Directors / Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "The ACB or Board reviews the CCO to preserve reporting independence."
                },
                {
                    "text": "The MD & CEO exclusively",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "External regulatory auditors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q14) The system of rules, practices, and processes by which a bank is directed and controlled is:",
            "options": [
                {
                    "text": "Corporate Governance",
                    "score": 10,
                    "feedback": "Corporate governance balances the interests of shareholders, management, customers, and regulators."
                },
                {
                    "text": "Compliance Auditing",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Vigilance Control",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Risk Management",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q15) Whistleblower reports in commercial banks must be submitted to the:",
            "options": [
                {
                    "text": "Designated Whistleblowing Officer / Chairman of the Audit Committee",
                    "score": 10,
                    "feedback": "Whistleblowing channels direct reports to CCO, CVO, or Chairman of Audit Committee."
                },
                {
                    "text": "General Public via press releases",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Branch Manager",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Vigilance inspector of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q16) The compliance function in banks is categorized as a:",
            "options": [
                {
                    "text": "Operational customer service function",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Revenue-generating function",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Control function",
                    "score": 10,
                    "feedback": "Compliance is a core internal control function."
                },
                {
                    "text": "Marketing function",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q17) Which board committee oversees the implementation of risk management policies and capital adequacy strategies?",
            "options": [
                {
                    "text": "Nomination Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Risk Management Committee of the Board (RMCB)",
                    "score": 10,
                    "feedback": "RMCB manages enterprise-wide risk strategies."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q18) In the context of vigilance, 'Concurrent Audit' helps banks by:",
            "options": [
                {
                    "text": "Identifying irregularities and compliance gaps in branch transactions in real-time",
                    "score": 10,
                    "feedback": "Concurrent audit is a parallel verification process to catch transaction gaps early."
                },
                {
                    "text": "Conducting annual board elections",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Formulating credit policies",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Advertising deposit schemes",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q19) The regulatory body that coordinates with IIBF to verify bank compliance certifications is:",
            "options": [
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "RBI is the primary commercial bank regulator in India."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Securities and Exchange Board of India (SEBI)",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q20) A bank officer who fails to verify customer identity under KYC norms exposes the bank to:",
            "options": [
                {
                    "text": "Interest rate sensitivity risks",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Credit default risk of retail depositors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Market and liquidity risks",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Compliance and legal risks under PMLA",
                    "score": 10,
                    "feedback": "Failing KYC violates AML/PMLA regulations, creating severe compliance risk."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q21) Under corporate governance norms, the Audit Committee of the Board (ACB) must consist of:",
            "options": [
                {
                    "text": "RBI nominees exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Representatives of trade unions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "A majority of independent directors",
                    "score": 10,
                    "feedback": "To maintain independence, the ACB must be dominated by independent directors."
                },
                {
                    "text": "Executive directors only",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q22) The document that defines the authorities, responsibilities, and reporting relationships of the compliance function in a bank is the:",
            "options": [
                {
                    "text": "Compliance Charter / Compliance Policy",
                    "score": 10,
                    "feedback": "The compliance charter/policy establishes the function's mandate."
                },
                {
                    "text": "Annual Report",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Branch Operating Manual",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Articles of Association",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q23) Which vigilance audit is performed retrospectively to examine senior executive credit decisions?",
            "options": [
                {
                    "text": "Compliance Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Vigilance Audit / Special Investigation",
                    "score": 10,
                    "feedback": "Vigilance audits investigate specific instances of administrative lapses or corruption."
                },
                {
                    "text": "Concurrent Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q24) Corporate governance failures in banks typically lead to:",
            "options": [
                {
                    "text": "An increase in stock valuations",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Immediate merger with the central bank",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Regulatory penalties, reputational damage, and loss of depositor trust",
                    "score": 10,
                    "feedback": "Bad governance compromises banking integrity, triggering severe trust loss."
                },
                {
                    "text": "An automatic increase in credit limits",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABM - Module D] (Q25) The compliance officer must possess which profile to qualify under RBI guidelines?",
            "options": [
                {
                    "text": "Good understanding of banking regulations, legal frameworks, and clean service record",
                    "score": 10,
                    "feedback": "Regulatory knowledge and high professional integrity are prerequisite for the CCO."
                },
                {
                    "text": "External IT auditing certification only",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Degree in marketing management",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Highest customer loan sourcing record",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        }
    ],
    "BFM": [
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q1) Under FCNR(B) deposits, in which currency is the deposit maintained and in what form are the funds held?",
            "options": [
                {
                    "text": "Foreign currency; Term Deposit only",
                    "score": 10,
                    "feedback": "FCNR(B) deposits are foreign currency term deposits."
                },
                {
                    "text": "Indian Rupees; Savings Account only",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Rupees; Recurring Deposit only",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Foreign currency; Current Account only",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q2) According to UCPDC 600, if an LC does not state whether it is revocable or irrevocable, it is considered:",
            "options": [
                {
                    "text": "Irrevocable",
                    "score": 10,
                    "feedback": "UCPDC 600 makes all LCs automatically irrevocable."
                },
                {
                    "text": "Revocable",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Subject to negotiation",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Invalid and void",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q3) What is the annual limit for remittances by resident individuals under the Liberalised Remittance Scheme (LRS)?",
            "options": [
                {
                    "text": "USD 250,000 per financial year",
                    "score": 10,
                    "feedback": "The LRS limit is USD 250,000 per financial year."
                },
                {
                    "text": "USD 500,000 per financial year",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unlimited subject to tax clearance",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "USD 100,000 per financial year",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q4) If the USD/INR Spot rate is Rs. 82.75 and the 3-month USD premium is Rs. 0.65, what is the 3-month Outright Forward Rate?",
            "options": [
                {
                    "text": "Rs. 83.40",
                    "score": 10,
                    "feedback": "Forward Rate = 82.75 + 0.65."
                },
                {
                    "text": "Rs. 82.10",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 82.75",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q5) Which account is an interest-bearing Rupee account opened by an NRI, where funds are fully repatriable?",
            "options": [
                {
                    "text": "FCNR Account",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "RFC Account",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "NRO Account (Non-Resident Ordinary)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "NRE Account",
                    "score": 10,
                    "feedback": "NRE accounts are Rupee accounts with tax-free repatriation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q6) Under LRS, remittances for which of the following activities is strictly prohibited?",
            "options": [
                {
                    "text": "Remittance for medical treatment",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Remittance for purchase of property abroad",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Remittance for margin calls or trading in foreign exchange abroad",
                    "score": 10,
                    "feedback": "Remittances for speculative transactions or forex margins are prohibited."
                },
                {
                    "text": "Remittance for overseas education",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q7) In exchange rate calculations, a transaction where exchange of funds takes place on the next working day of the transaction (T+1) is called:",
            "options": [
                {
                    "text": "FORWARD transaction",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "TODAY value transaction",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "SPOT value transaction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "TOM value transaction",
                    "score": 10,
                    "feedback": "TODAY is T+0, TOM is T+1, SPOT is T+2."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q8) The document issued by a shipping company confirming receipt of goods and undertaking to transport them is:",
            "options": [
                {
                    "text": "Bill of Lading",
                    "score": 10,
                    "feedback": "Bill of Lading is a document of title to goods."
                },
                {
                    "text": "Commercial Invoice",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Certificate of Origin",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Insurance Policy",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q9) The rate at which a bank is willing to buy foreign currency is called the:",
            "options": [
                {
                    "text": "Spread",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ask Rate / Selling Rate",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Bid Rate / Buying Rate",
                    "score": 10,
                    "feedback": "Banks buy foreign currency at the lower Bid/Buying rate."
                },
                {
                    "text": "Forward Premium",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q10) Which NRI account is held in foreign currency and is exempt from Indian income tax?",
            "options": [
                {
                    "text": "PPF Account",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Savings Rupee Account",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "NRO Account",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "FCNR(B) Account",
                    "score": 10,
                    "feedback": "Foreign Currency Non-Resident (Bank) deposits are tax-free."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q11) In letters of credit, the bank that adds its undertaking to pay in addition to the issuing bank is the:",
            "options": [
                {
                    "text": "Reimbursing Bank",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Advising Bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Confirming Bank",
                    "score": 10,
                    "feedback": "Confirming bank assumes payment liability alongside the issuer."
                },
                {
                    "text": "Negotiating Bank",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q12) Which of the following is a capital account transaction allowed under LRS?",
            "options": [
                {
                    "text": "Payment of medical checkup fees abroad",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Acquisition of foreign equity shares or debt instruments overseas",
                    "score": 10,
                    "feedback": "Equity/property purchase is a capital account transaction."
                },
                {
                    "text": "Remittance for overseas holiday travel",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Remittance for gift to a relative",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q13) The premium or discount on a forward exchange rate is determined by:",
            "options": [
                {
                    "text": "Interest rate differentials between the two currencies",
                    "score": 10,
                    "feedback": "Forward differentials are driven by interest rate parity."
                },
                {
                    "text": "Gold reserve holdings",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The balance of trade surplus",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The stock index prices of both countries",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q14) In export finance, packing credit is provided to exporters for:",
            "options": [
                {
                    "text": "Refinancing corporate debts",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Paying import duties on foreign machinery",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Discounting bills after shipment",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Purchasing raw materials, manufacturing, and packing goods before shipment",
                    "score": 10,
                    "feedback": "Packing credit is pre-shipment finance."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q15) The international standard rules governing collections of commercial documents are called:",
            "options": [
                {
                    "text": "URC 522 (Uniform Rules for Collections)",
                    "score": 10,
                    "feedback": "Collections are governed by ICC URC 522."
                },
                {
                    "text": "UCPDC 600",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "ISBP 745",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Incoterms 2020",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q16) NRO account interest earnings are:",
            "options": [
                {
                    "text": "Exempt from local municipal tax only",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Subject to tax deduction at source (TDS) in India",
                    "score": 10,
                    "feedback": "NRO interest is taxable in India."
                },
                {
                    "text": "Completely exempt from Indian income tax",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Not repatriable under any conditions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q17) A bill of exchange drawn by the exporter on the importer is also referred to as a:",
            "options": [
                {
                    "text": "Trust Receipt",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Bill of Lading",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Letter of Credit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Draft",
                    "score": 10,
                    "feedback": "A bill of exchange is a draft requesting payment."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q18) The difference between the buying rate and selling rate of a foreign currency is called the:",
            "options": [
                {
                    "text": "Discount",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Spread",
                    "score": 10,
                    "feedback": "Exchange spread is the bank's profit margin."
                },
                {
                    "text": "Premium",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Margin",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q19) Which of the following is NOT an eligible currency for opening FCNR(B) deposits?",
            "options": [
                {
                    "text": "Indian Rupee (INR)",
                    "score": 10,
                    "feedback": "FCNR(B) can only be opened in permitted foreign currencies."
                },
                {
                    "text": "US Dollar (USD)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Euro (EUR)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "British Pound (GBP)",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q20) In letters of credit, 'Discrepancy' refers to:",
            "options": [
                {
                    "text": "Damaged shipping containers",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Non-conformity of the presented documents with the LC terms and conditions",
                    "score": 10,
                    "feedback": "Discrepancy means document presentation violates LC rules."
                },
                {
                    "text": "Currency conversion rate fluctuations",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Delay in vessel arrival",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q21) Under FEMA, what is the maximum duration for which an exporter must realize and repatriate full export value to India?",
            "options": [
                {
                    "text": "3 months",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "12 months from the date of export",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "6 months from the date of export",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "9 months from the date of export",
                    "score": 10,
                    "feedback": "FEMA requires realization of export proceeds within 9 months."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q22) An exchange rate quote where the foreign currency is constant and local currency varies is a:",
            "options": [
                {
                    "text": "Direct Quote",
                    "score": 10,
                    "feedback": "E.g. 1 USD = 83 INR is a direct quote in India."
                },
                {
                    "text": "Cross Rate",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Forward Quote",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Indirect Quote",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q23) Post-shipment finance is provided to exporters to:",
            "options": [
                {
                    "text": "Insure warehouse assets against fire",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Pay factory worker wages",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Purchase raw materials in the local market",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Bridge the gap between shipment of goods and receipt of proceeds from the overseas buyer",
                    "score": 10,
                    "feedback": "Post-shipment finance covers the transit and credit period of exports."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q24) Under the ECGC policies, commercial risks covered include:",
            "options": [
                {
                    "text": "Insolvency of the buyer or default in payment",
                    "score": 10,
                    "feedback": "Insolvency/default are commercial risks; war/restrictions are political risks."
                },
                {
                    "text": "War or civil disturbances in the buyer's country",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Imposition of import restrictions abroad",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Change in global exchange rates",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BFM - Module A] (Q25) A transaction where foreign exchange is bought/sold on spot basis and simultaneously sold/bought on forward basis is a:",
            "options": [
                {
                    "text": "Swap Transaction",
                    "score": 10,
                    "feedback": "Swap involves simultaneous buy and sell of matching amounts of currency for different value dates."
                },
                {
                    "text": "Outright Forward",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Cross Rate Transaction",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Spot Arbitrage",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q1) Under Basel III, Common Equity Tier 1 (CET1) ratio for Indian banks must be at least:",
            "options": [
                {
                    "text": "9.0% of Risk Weighted Assets",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "8.0% of Risk Weighted Assets",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "4.5% of Risk Weighted Assets",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "5.5% of Risk Weighted Assets",
                    "score": 10,
                    "feedback": "RBI requires a minimum CET1 of 5.5% for Indian banks."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q2) The Capital Conservation Buffer (CCB) under Basel III guidelines is set at:",
            "options": [
                {
                    "text": "1.0% of Risk Weighted Assets",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "3.0% of Risk Weighted Assets",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "1.5% of Risk Weighted Assets",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "2.5% of Risk Weighted Assets",
                    "score": 10,
                    "feedback": "CCB is 2.5%, met using CET1."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q3) Under the Basic Indicator Approach (BIA), capital charge for operational risk is calculated as a percentage of:",
            "options": [
                {
                    "text": "15% of positive average gross income over the previous three years",
                    "score": 10,
                    "feedback": "BIA uses a alpha factor of 15% applied to positive gross income."
                },
                {
                    "text": "12% of risk weighted assets",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "15% of net profits",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "18% of total assets",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q4) Calculate the CRAR for a bank with Total Capital of Rs. 103 Crore and Risk Weighted Assets of Rs. 1150 Crore.",
            "options": [
                {
                    "text": "2.09:1 and Rs. 180 lakhAR",
                    "score": 10,
                    "feedback": "CRAR = (Total Capital / RWA) * 100."
                },
                {
                    "text": "1.00:1 and Rs. 165 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "0.50:1 and Rs. 0 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "2.09:1 and Rs. 345 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q5) Under Basel risk measures, 'Exposure at Default' (EAD) represents:",
            "options": [
                {
                    "text": "The probability of default",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The total expected exposure of the bank to the borrower at the time of default",
                    "score": 10,
                    "feedback": "EAD is the gross dollar exposure when default occurs."
                },
                {
                    "text": "The market value of the collateral security",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The percentage loss on the defaulted asset",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q6) Which Basel pillar covers market discipline, requiring banks to publish public disclosures of their capital and risk profiles?",
            "options": [
                {
                    "text": "Pillar 1",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Pillar 3",
                    "score": 10,
                    "feedback": "Pillar 1 is Minimum Capital, Pillar 2 is Supervisory Review (ICAAP), Pillar 3 is Market Discipline."
                },
                {
                    "text": "Pillar 2",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Pillar 4",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q7) Under the standardised approach for credit risk, what risk weight is assigned to AAA rated corporate exposure?",
            "options": [
                {
                    "text": "20%",
                    "score": 10,
                    "feedback": "Under RBI rules, AAA corporate exposure has a 20% risk weight."
                },
                {
                    "text": "0%",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "50%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "100%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q8) The risk of loss resulting from interest rate changes affecting the bank's trading book assets is categorized under:",
            "options": [
                {
                    "text": "Market Risk",
                    "score": 10,
                    "feedback": "Trading book rate risk is market risk; banking book rate risk is IRRBB."
                },
                {
                    "text": "Credit Risk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Operational Risk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Liquidity Risk",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q9) Under Basel III leverage ratio rules, the leverage ratio is defined as:",
            "options": [
                {
                    "text": "Common Equity / Net Advances",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Total Capital / Risk Weighted Assets",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "CET1 / Total Deposits",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Tier 1 Capital / Total Exposure",
                    "score": 10,
                    "feedback": "Leverage ratio is Tier 1 Capital divided by the bank's total unweighted exposure (on and off balance sheet)."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q10) Which operational risk approach permits banks to use their own internally generated loss data and scenarios to determine capital charge?",
            "options": [
                {
                    "text": "Advanced Measurement Approach (AMA)",
                    "score": 10,
                    "feedback": "AMA uses internal data, metrics, and scenario analysis for operational risk capital."
                },
                {
                    "text": "Basic Indicator Approach (BIA)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The Standardised Approach (TSA)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Internal Ratings Based Approach (IRB)",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q11) The probability that a borrower will fail to meet their obligations within a given time frame is:",
            "options": [
                {
                    "text": "Exposure at Default (EAD)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Credit Default Swap (CDS)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Loss Given Default (LGD)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Probability of Default (PD)",
                    "score": 10,
                    "feedback": "PD is the likelihood of borrower default over a 1-year horizon."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q12) The capital buffer designed to accumulate capital during credit expansions to be drawn down during stress is the:",
            "options": [
                {
                    "text": "Countercyclical Capital Buffer (CCCB)",
                    "score": 10,
                    "feedback": "CCCB varies between 0% and 2.5% to mitigate systemic credit growth risks."
                },
                {
                    "text": "Capital Conservation Buffer",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Liquidity Coverage Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Systemic Risk Buffer",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q13) What risk weight is assigned to cash holdings in banks and balances with the RBI?",
            "options": [
                {
                    "text": "50%",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "100%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "20%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "0%",
                    "score": 10,
                    "feedback": "Cash and RBI balances carry zero risk weight."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q14) The risk that a bank cannot meet its cash flow commitments as they fall due is:",
            "options": [
                {
                    "text": "Liquidity Risk",
                    "score": 10,
                    "feedback": "Liquidity risk is cash flow insolvency."
                },
                {
                    "text": "Credit Risk",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Solvency Risk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Operational Risk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q15) Under the standardized approach for market risk, what is the regulatory capital charge for interest rate risk in the trading book computed as?",
            "options": [
                {
                    "text": "Standard deviation of spot rates",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "20% of risk-weighted assets",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "15% of gross income",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Specific risk charge plus general market risk charge",
                    "score": 10,
                    "feedback": "Trading book rate risk is specific risk (credit quality) plus general market risk (market moves)."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q16) What is the minimum overall Capital Adequacy Ratio (CAR) for commercial banks in India (excluding CCB)?",
            "options": [
                {
                    "text": "9%",
                    "score": 10,
                    "feedback": "RBI requires banks to maintain a minimum CAR of 9% (compared to Basel's 8%)."
                },
                {
                    "text": "8%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "10%",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "11.5%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q17) The metric representing the loss percentage after factoring in collateral recoveries on default is:",
            "options": [
                {
                    "text": "Credit Valuation Adjustment (CVA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Loss Given Default (LGD)",
                    "score": 10,
                    "feedback": "LGD = 1 - Recovery Rate."
                },
                {
                    "text": "Probability of Default (PD)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Exposure at Default (EAD)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q18) Which Basel framework introduced the Liquidity Coverage Ratio (LCR) and Net Stable Funding Ratio (NSFR)?",
            "options": [
                {
                    "text": "Basel I",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Basel III",
                    "score": 10,
                    "feedback": "Basel III introduced liquidity ratios alongside capital buffers."
                },
                {
                    "text": "Basel IV",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Basel II",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q19) What risk weight is assigned to residential home loans with loan-to-value (LTV) ratios below 75%?",
            "options": [
                {
                    "text": "50%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "35%",
                    "score": 10,
                    "feedback": "RBI guidelines specify a 35% risk weight for standard home loans with LTV <= 75%."
                },
                {
                    "text": "75%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "100%",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q20) The process of assessing enterprise-wide risks, capital requirements, and stress testing by the bank is called:",
            "options": [
                {
                    "text": "Credit Rating Appraisal",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Basel Capital Reporting",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Supervisory Review and Evaluation Process (SREP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Internal Capital Adequacy Assessment Process (ICAAP)",
                    "score": 10,
                    "feedback": "ICAAP is the bank's own internal capital adequacy process under Pillar 2."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q21) The risk of loss arising from default by a counterparty before the final settlement of a transaction's cash flows is:",
            "options": [
                {
                    "text": "Counterparty Credit Risk (CCR)",
                    "score": 10,
                    "feedback": "CCR arises from derivatives or securities financing transactions before settlement."
                },
                {
                    "text": "Settlement Risk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Market Risk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Operational Risk",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q22) Under the standardised approach for operational risk, the business lines are mapped into how many regulatory segments?",
            "options": [
                {
                    "text": "12",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "5",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "10",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "8",
                    "score": 10,
                    "feedback": "The Standardised Approach maps bank business into 8 lines with specific beta factors."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q23) What does the 'Net Stable Funding Ratio' (NSFR) measure?",
            "options": [
                {
                    "text": "The total equity capital ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The amount of available stable funding relative to required stable funding over a 1-year horizon",
                    "score": 10,
                    "feedback": "NSFR is a long-term structural liquidity ratio."
                },
                {
                    "text": "The growth rate of savings deposits",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "High-quality liquid assets available for a 30-day cash outflow",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q24) The supervisory assessment of the bank's ICAAP conducted by the RBI is known as:",
            "options": [
                {
                    "text": "Supervisory Review and Evaluation Process (SREP)",
                    "score": 10,
                    "feedback": "SREP is the supervisor's evaluation of the bank's internal process under Pillar 2."
                },
                {
                    "text": "Risk Based Supervision (RBS)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Concurrent Audit Review",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Capital Adequacy Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BFM - Module B] (Q25) What represents 'Market Risk' in Basel regulatory capital?",
            "options": [
                {
                    "text": "The risk of corporate loan defaults",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The risk of customer withdrawals",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The risk of losses in on- and off-balance-sheet positions arising from movements in market prices",
                    "score": 10,
                    "feedback": "Market risk is caused by changes in interest rates, equities, foreign exchange, or commodities."
                },
                {
                    "text": "The risk of ATM system crashes",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q1) In treasury, which money market instrument is issued by commercial banks to raise short-term resources, with a maturity up to 1 year?",
            "options": [
                {
                    "text": "Certificate of Deposit (CD)",
                    "score": 10,
                    "feedback": "CDs are bank-issued short term deposits."
                },
                {
                    "text": "Commercial Paper (CP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Call Money",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Treasury Bill",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q2) Which treasury desk is responsible for managing the bank's cash reserves (CRR/SLR) and short-term liquidity?",
            "options": [
                {
                    "text": "Back Office",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Derivatives Desk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Forex Desk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Domestic Money Market Desk",
                    "score": 10,
                    "feedback": "The money market desk manages reserve requirements and interbank lending."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q3) The interest rate risk measure representing the weighted average time to receive all cash flows from a bond is:",
            "options": [
                {
                    "text": "Macaulay Duration",
                    "score": 10,
                    "feedback": "Macaulay duration measures the weighted average maturity of cash flows."
                },
                {
                    "text": "Modified Duration",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Yield to Maturity (YTM)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Convexity",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q4) In treasury, which money market instrument is issued by commercial banks to raise short-term resources, with a maturity up to 1 year?",
            "options": [
                {
                    "text": "Call Money",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Commercial Paper (CP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Certificate of Deposit (CD)",
                    "score": 10,
                    "feedback": "CDs are bank-issued short term deposits."
                },
                {
                    "text": "Treasury Bill",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q5) Which treasury desk is responsible for managing the bank's cash reserves (CRR/SLR) and short-term liquidity?",
            "options": [
                {
                    "text": "Back Office",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Derivatives Desk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Forex Desk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Domestic Money Market Desk",
                    "score": 10,
                    "feedback": "The money market desk manages reserve requirements and interbank lending."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q6) The interest rate risk measure representing the weighted average time to receive all cash flows from a bond is:",
            "options": [
                {
                    "text": "Convexity",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Modified Duration",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Macaulay Duration",
                    "score": 10,
                    "feedback": "Macaulay duration measures the weighted average maturity of cash flows."
                },
                {
                    "text": "Yield to Maturity (YTM)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q7) In treasury, which money market instrument is issued by commercial banks to raise short-term resources, with a maturity up to 1 year?",
            "options": [
                {
                    "text": "Treasury Bill",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Commercial Paper (CP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Call Money",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Certificate of Deposit (CD)",
                    "score": 10,
                    "feedback": "CDs are bank-issued short term deposits."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q8) Which treasury desk is responsible for managing the bank's cash reserves (CRR/SLR) and short-term liquidity?",
            "options": [
                {
                    "text": "Domestic Money Market Desk",
                    "score": 10,
                    "feedback": "The money market desk manages reserve requirements and interbank lending."
                },
                {
                    "text": "Forex Desk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Derivatives Desk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Back Office",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q9) The interest rate risk measure representing the weighted average time to receive all cash flows from a bond is:",
            "options": [
                {
                    "text": "Macaulay Duration",
                    "score": 10,
                    "feedback": "Macaulay duration measures the weighted average maturity of cash flows."
                },
                {
                    "text": "Convexity",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Modified Duration",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Yield to Maturity (YTM)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q10) In treasury, which money market instrument is issued by commercial banks to raise short-term resources, with a maturity up to 1 year?",
            "options": [
                {
                    "text": "Certificate of Deposit (CD)",
                    "score": 10,
                    "feedback": "CDs are bank-issued short term deposits."
                },
                {
                    "text": "Call Money",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Treasury Bill",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Commercial Paper (CP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q11) Which treasury desk is responsible for managing the bank's cash reserves (CRR/SLR) and short-term liquidity?",
            "options": [
                {
                    "text": "Domestic Money Market Desk",
                    "score": 10,
                    "feedback": "The money market desk manages reserve requirements and interbank lending."
                },
                {
                    "text": "Forex Desk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Back Office",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Derivatives Desk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q12) The interest rate risk measure representing the weighted average time to receive all cash flows from a bond is:",
            "options": [
                {
                    "text": "Macaulay Duration",
                    "score": 10,
                    "feedback": "Macaulay duration measures the weighted average maturity of cash flows."
                },
                {
                    "text": "Modified Duration",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Convexity",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Yield to Maturity (YTM)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q13) In treasury, which money market instrument is issued by commercial banks to raise short-term resources, with a maturity up to 1 year?",
            "options": [
                {
                    "text": "Call Money",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Treasury Bill",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Commercial Paper (CP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Certificate of Deposit (CD)",
                    "score": 10,
                    "feedback": "CDs are bank-issued short term deposits."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q14) Which treasury desk is responsible for managing the bank's cash reserves (CRR/SLR) and short-term liquidity?",
            "options": [
                {
                    "text": "Forex Desk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Derivatives Desk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Back Office",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Domestic Money Market Desk",
                    "score": 10,
                    "feedback": "The money market desk manages reserve requirements and interbank lending."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q15) The interest rate risk measure representing the weighted average time to receive all cash flows from a bond is:",
            "options": [
                {
                    "text": "Macaulay Duration",
                    "score": 10,
                    "feedback": "Macaulay duration measures the weighted average maturity of cash flows."
                },
                {
                    "text": "Yield to Maturity (YTM)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Convexity",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Modified Duration",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q16) In treasury, which money market instrument is issued by commercial banks to raise short-term resources, with a maturity up to 1 year?",
            "options": [
                {
                    "text": "Commercial Paper (CP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Certificate of Deposit (CD)",
                    "score": 10,
                    "feedback": "CDs are bank-issued short term deposits."
                },
                {
                    "text": "Treasury Bill",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Call Money",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q17) Which treasury desk is responsible for managing the bank's cash reserves (CRR/SLR) and short-term liquidity?",
            "options": [
                {
                    "text": "Derivatives Desk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Back Office",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Forex Desk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Domestic Money Market Desk",
                    "score": 10,
                    "feedback": "The money market desk manages reserve requirements and interbank lending."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q18) The interest rate risk measure representing the weighted average time to receive all cash flows from a bond is:",
            "options": [
                {
                    "text": "Modified Duration",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Macaulay Duration",
                    "score": 10,
                    "feedback": "Macaulay duration measures the weighted average maturity of cash flows."
                },
                {
                    "text": "Convexity",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Yield to Maturity (YTM)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q19) In treasury, which money market instrument is issued by commercial banks to raise short-term resources, with a maturity up to 1 year?",
            "options": [
                {
                    "text": "Certificate of Deposit (CD)",
                    "score": 10,
                    "feedback": "CDs are bank-issued short term deposits."
                },
                {
                    "text": "Commercial Paper (CP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Treasury Bill",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Call Money",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q20) Which treasury desk is responsible for managing the bank's cash reserves (CRR/SLR) and short-term liquidity?",
            "options": [
                {
                    "text": "Forex Desk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Derivatives Desk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Back Office",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Domestic Money Market Desk",
                    "score": 10,
                    "feedback": "The money market desk manages reserve requirements and interbank lending."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q21) The interest rate risk measure representing the weighted average time to receive all cash flows from a bond is:",
            "options": [
                {
                    "text": "Macaulay Duration",
                    "score": 10,
                    "feedback": "Macaulay duration measures the weighted average maturity of cash flows."
                },
                {
                    "text": "Modified Duration",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Yield to Maturity (YTM)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Convexity",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q22) In treasury, which money market instrument is issued by commercial banks to raise short-term resources, with a maturity up to 1 year?",
            "options": [
                {
                    "text": "Certificate of Deposit (CD)",
                    "score": 10,
                    "feedback": "CDs are bank-issued short term deposits."
                },
                {
                    "text": "Commercial Paper (CP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Treasury Bill",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Call Money",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q23) Which treasury desk is responsible for managing the bank's cash reserves (CRR/SLR) and short-term liquidity?",
            "options": [
                {
                    "text": "Derivatives Desk",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Forex Desk",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Domestic Money Market Desk",
                    "score": 10,
                    "feedback": "The money market desk manages reserve requirements and interbank lending."
                },
                {
                    "text": "Back Office",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q24) The interest rate risk measure representing the weighted average time to receive all cash flows from a bond is:",
            "options": [
                {
                    "text": "Yield to Maturity (YTM)",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Modified Duration",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Convexity",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Macaulay Duration",
                    "score": 10,
                    "feedback": "Macaulay duration measures the weighted average maturity of cash flows."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BFM - Module C] (Q25) In treasury, which money market instrument is issued by commercial banks to raise short-term resources, with a maturity up to 1 year?",
            "options": [
                {
                    "text": "Certificate of Deposit (CD)",
                    "score": 10,
                    "feedback": "CDs are bank-issued short term deposits."
                },
                {
                    "text": "Call Money",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Treasury Bill",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Commercial Paper (CP)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q1) The responsibility for establishing a compliance culture and policy in commercial banks lies with:",
            "options": [
                {
                    "text": "The Managing Director exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The Board of Directors",
                    "score": 10,
                    "feedback": "The Board of Directors approves the compliance policy and oversees implementation."
                },
                {
                    "text": "The Chief Compliance Officer",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The Head of Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q2) In corporate governance, what does the 'Three Lines of Defense' model represent in risk management?",
            "options": [
                {
                    "text": "Business Operations (1st), Risk & Compliance (2nd), and Internal Audit (3rd)",
                    "score": 10,
                    "feedback": "First line owns risk, second line oversees, third line provides independent assurance."
                },
                {
                    "text": "Front Office, Mid Office, and Back Office",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Credit, Market, and Operational Risk teams",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "RBI, Board of Directors, and General Public",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q3) Whistleblower policies in banks are designed to:",
            "options": [
                {
                    "text": "Protect employees who report illegal or unethical behavior from retaliation",
                    "score": 10,
                    "feedback": "Whistleblower frameworks ensure safe reporting channels for employees."
                },
                {
                    "text": "Publish bank interest rates in newspapers",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Monitor customer ATM card transactions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Automate branch customer queues",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q4) The compliance audit function provides independent assurance on compliance to:",
            "options": [
                {
                    "text": "The Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "Compliance audit reports directly to the Audit Committee of the Board."
                },
                {
                    "text": "The Managing Director & CEO",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The Chief Compliance Officer",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The branch managers",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q5) Under RBI corporate governance rules, what is the maximum age limit for a non-executive director on the board of a bank?",
            "options": [
                {
                    "text": "80 years",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "70 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "75 years",
                    "score": 10,
                    "feedback": "RBI guidelines cap the age of non-executive bank directors at 75 years."
                },
                {
                    "text": "65 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q6) Which of the following is a key component of a bank's GRC system?",
            "options": [
                {
                    "text": "Risk identification, compliance monitoring, and governance reporting",
                    "score": 10,
                    "feedback": "GRC integrates governance, risk, and regulatory compliance."
                },
                {
                    "text": "Human resource recruitment profiles",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Branch counter cash transactions",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Online customer advertising",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q7) The Chief Compliance Officer (CCO) in commercial banks must be appointed for a minimum tenure of:",
            "options": [
                {
                    "text": "1 year",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "5 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "2 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "3 years",
                    "score": 10,
                    "feedback": "RBI guidelines specify a minimum tenure of 3 years for the CCO to ensure continuity and independence."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q8) Which committee is responsible for reviewing and resolving issues related to employee grievances and corporate ethics at the board level?",
            "options": [
                {
                    "text": "Credit Sanctioning Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Nomination and Remuneration Committee / Board Ethics Committee",
                    "score": 10,
                    "feedback": "Ethics and board composition fall under Nomination & Remuneration/Ethics Committee."
                },
                {
                    "text": "Risk Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q9) In public sector banks, who conducts investigation into allegations of corruption against senior officials?",
            "options": [
                {
                    "text": "Vigilance Officer of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Central Vigilance Commission (CVC) / Central Bureau of Investigation (CBI)",
                    "score": 10,
                    "feedback": "CVC and CBI handle vigilance and corruption checks for senior officers."
                },
                {
                    "text": "RBI Supervision Department",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q10) What represents 'Compliance Risk' in commercial banking?",
            "options": [
                {
                    "text": "The risk of borrower default",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The risk of legal or regulatory sanctions, financial loss, or reputation damage due to failure to comply with laws",
                    "score": 10,
                    "feedback": "Compliance risk is the consequence of failing to adhere to regulatory mandates."
                },
                {
                    "text": "The risk of staff turnover",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The risk of capital inadequacy in treasury trading",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q11) Which report must banks submit periodically to the RBI to confirm compliance with regulatory guidelines?",
            "options": [
                {
                    "text": "Compliance Certificate / Compliance Returns",
                    "score": 10,
                    "feedback": "Banks submit compliance certificates confirming adherence to RBI guidelines."
                },
                {
                    "text": "Credit Bureau Ledger",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Stock Statement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Annual General Report",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q12) The independent evaluation of a bank's compliance with laws, regulations, and internal codes is called:",
            "options": [
                {
                    "text": "Concurrent Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Vigilance Inspection",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Compliance Audit",
                    "score": 10,
                    "feedback": "Compliance audit focuses on regulatory and legislative conformity."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q13) Under RBI guidelines, the CCO's performance is reviewed annually by:",
            "options": [
                {
                    "text": "The Board of Directors / Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "The ACB or Board reviews the CCO to preserve reporting independence."
                },
                {
                    "text": "The MD & CEO exclusively",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "External regulatory auditors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The Chief Financial Officer",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q14) The system of rules, practices, and processes by which a bank is directed and controlled is:",
            "options": [
                {
                    "text": "Corporate Governance",
                    "score": 10,
                    "feedback": "Corporate governance balances the interests of shareholders, management, customers, and regulators."
                },
                {
                    "text": "Risk Management",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Vigilance Control",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Compliance Auditing",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q15) Whistleblower reports in commercial banks must be submitted to the:",
            "options": [
                {
                    "text": "Designated Whistleblowing Officer / Chairman of the Audit Committee",
                    "score": 10,
                    "feedback": "Whistleblowing channels direct reports to CCO, CVO, or Chairman of Audit Committee."
                },
                {
                    "text": "Vigilance inspector of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Branch Manager",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "General Public via press releases",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q16) The compliance function in banks is categorized as a:",
            "options": [
                {
                    "text": "Revenue-generating function",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Control function",
                    "score": 10,
                    "feedback": "Compliance is a core internal control function."
                },
                {
                    "text": "Marketing function",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Operational customer service function",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q17) Which board committee oversees the implementation of risk management policies and capital adequacy strategies?",
            "options": [
                {
                    "text": "Risk Management Committee of the Board (RMCB)",
                    "score": 10,
                    "feedback": "RMCB manages enterprise-wide risk strategies."
                },
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Nomination Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q18) In the context of vigilance, 'Concurrent Audit' helps banks by:",
            "options": [
                {
                    "text": "Conducting annual board elections",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Identifying irregularities and compliance gaps in branch transactions in real-time",
                    "score": 10,
                    "feedback": "Concurrent audit is a parallel verification process to catch transaction gaps early."
                },
                {
                    "text": "Formulating credit policies",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Advertising deposit schemes",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q19) The regulatory body that coordinates with IIBF to verify bank compliance certifications is:",
            "options": [
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Securities and Exchange Board of India (SEBI)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "RBI is the primary commercial bank regulator in India."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q20) A bank officer who fails to verify customer identity under KYC norms exposes the bank to:",
            "options": [
                {
                    "text": "Credit default risk of retail depositors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Compliance and legal risks under PMLA",
                    "score": 10,
                    "feedback": "Failing KYC violates AML/PMLA regulations, creating severe compliance risk."
                },
                {
                    "text": "Market and liquidity risks",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Interest rate sensitivity risks",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q21) Under corporate governance norms, the Audit Committee of the Board (ACB) must consist of:",
            "options": [
                {
                    "text": "Representatives of trade unions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Executive directors only",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "A majority of independent directors",
                    "score": 10,
                    "feedback": "To maintain independence, the ACB must be dominated by independent directors."
                },
                {
                    "text": "RBI nominees exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q22) The document that defines the authorities, responsibilities, and reporting relationships of the compliance function in a bank is the:",
            "options": [
                {
                    "text": "Articles of Association",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Branch Operating Manual",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Annual Report",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Compliance Charter / Compliance Policy",
                    "score": 10,
                    "feedback": "The compliance charter/policy establishes the function's mandate."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q23) Which vigilance audit is performed retrospectively to examine senior executive credit decisions?",
            "options": [
                {
                    "text": "Vigilance Audit / Special Investigation",
                    "score": 10,
                    "feedback": "Vigilance audits investigate specific instances of administrative lapses or corruption."
                },
                {
                    "text": "Concurrent Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Compliance Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q24) Corporate governance failures in banks typically lead to:",
            "options": [
                {
                    "text": "An automatic increase in credit limits",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Immediate merger with the central bank",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "An increase in stock valuations",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Regulatory penalties, reputational damage, and loss of depositor trust",
                    "score": 10,
                    "feedback": "Bad governance compromises banking integrity, triggering severe trust loss."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BFM - Module D] (Q25) The compliance officer must possess which profile to qualify under RBI guidelines?",
            "options": [
                {
                    "text": "Good understanding of banking regulations, legal frameworks, and clean service record",
                    "score": 10,
                    "feedback": "Regulatory knowledge and high professional integrity are prerequisite for the CCO."
                },
                {
                    "text": "Highest customer loan sourcing record",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "External IT auditing certification only",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Degree in marketing management",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        }
    ],
    "ABFM": [
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q1) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q2) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q3) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q4) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q5) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q6) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q7) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q8) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q9) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q10) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q11) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q12) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q13) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q14) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q15) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q16) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q17) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q18) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q19) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q20) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q21) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q22) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q23) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q24) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ABFM - Module A] (Q25) According to Henry Fayol, the management principle that states an employee should receive orders from only one superior is:",
            "options": [
                {
                    "text": "Scalar Chain",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Division of Labor",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Unity of Direction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unity of Command",
                    "score": 10,
                    "feedback": "Unity of command prevents conflicting orders by establishing a single direct supervisor."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q1) A project has an initial outlay of Rs. 50 lakh and generates cash inflows of Rs. 120 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 70.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 59.09 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q2) A project has an initial outlay of Rs. 55 lakh and generates cash inflows of Rs. 130 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 63.18 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 75.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q3) A project has an initial outlay of Rs. 60 lakh and generates cash inflows of Rs. 140 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 67.27 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 80.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q4) A project has an initial outlay of Rs. 65 lakh and generates cash inflows of Rs. 150 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 85.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 71.36 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q5) A project has an initial outlay of Rs. 70 lakh and generates cash inflows of Rs. 160 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 75.45 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 90.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q6) A project has an initial outlay of Rs. 75 lakh and generates cash inflows of Rs. 170 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 95.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 79.55 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q7) A project has an initial outlay of Rs. 80 lakh and generates cash inflows of Rs. 180 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 100.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 83.64 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q8) A project has an initial outlay of Rs. 85 lakh and generates cash inflows of Rs. 190 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 105.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 87.73 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q9) A project has an initial outlay of Rs. 90 lakh and generates cash inflows of Rs. 200 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 91.82 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 110.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q10) A project has an initial outlay of Rs. 95 lakh and generates cash inflows of Rs. 210 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 115.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 95.91 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q11) A project has an initial outlay of Rs. 100 lakh and generates cash inflows of Rs. 220 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 100.00 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 120.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q12) A project has an initial outlay of Rs. 105 lakh and generates cash inflows of Rs. 230 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 125.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 104.09 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q13) A project has an initial outlay of Rs. 110 lakh and generates cash inflows of Rs. 240 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 108.18 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 130.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q14) A project has an initial outlay of Rs. 115 lakh and generates cash inflows of Rs. 250 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 112.27 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 135.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q15) A project has an initial outlay of Rs. 120 lakh and generates cash inflows of Rs. 260 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 140.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 116.36 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q16) A project has an initial outlay of Rs. 125 lakh and generates cash inflows of Rs. 270 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 145.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 120.45 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q17) A project has an initial outlay of Rs. 130 lakh and generates cash inflows of Rs. 280 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 124.55 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 150.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q18) A project has an initial outlay of Rs. 135 lakh and generates cash inflows of Rs. 290 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 128.64 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 155.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q19) A project has an initial outlay of Rs. 140 lakh and generates cash inflows of Rs. 300 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 132.73 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 160.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q20) A project has an initial outlay of Rs. 145 lakh and generates cash inflows of Rs. 310 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 136.82 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 165.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q21) A project has an initial outlay of Rs. 150 lakh and generates cash inflows of Rs. 320 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 140.91 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 170.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q22) A project has an initial outlay of Rs. 155 lakh and generates cash inflows of Rs. 330 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 145.00 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 175.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q23) A project has an initial outlay of Rs. 160 lakh and generates cash inflows of Rs. 340 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 149.09 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 180.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q24) A project has an initial outlay of Rs. 165 lakh and generates cash inflows of Rs. 350 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 153.18 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 185.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ABFM - Module B] (Q25) A project has an initial outlay of Rs. 170 lakh and generates cash inflows of Rs. 360 lakh. What is the NPV at a discount rate of 10%?",
            "options": [
                {
                    "text": "Rs. 0.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 157.27 lakh",
                    "score": 10,
                    "feedback": "NPV = Cash Inflow / 1.10 - Outlay."
                },
                {
                    "text": "Rs. 10.00 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 190.00 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q1) In working capital financing, the Net Working Capital (NWC) is calculated as:",
            "options": [
                {
                    "text": "Net Profit + Depreciation",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Long Term Funds - Fixed Assets",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Total Assets - Total Liabilities",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Current Assets - Current Liabilities",
                    "score": 10,
                    "feedback": "NWC represents short-term liquidity, Current Assets minus Current Liabilities."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q2) Under the Tandon Committee Method 1 of working capital limit, the borrower must contribute what percentage of the Working Capital Gap?",
            "options": [
                {
                    "text": "25%",
                    "score": 10,
                    "feedback": "Method 1 requires a 25% borrower contribution from long-term sources."
                },
                {
                    "text": "15%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "50%",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "40%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q3) What is the primary indicator used to assess the debt-servicing capability of a borrower for a long-term project loan?",
            "options": [
                {
                    "text": "Debt Service Coverage Ratio (DSCR)",
                    "score": 10,
                    "feedback": "DSCR measures the cash available to pay debt interest and principal."
                },
                {
                    "text": "Interest Coverage Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Debt-Equity Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Current Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q4) A company has Current Assets of Rs. 345 lakh and Current Liabilities of Rs. 165 lakh. What is the Current Ratio?",
            "options": [
                {
                    "text": "1.00:1 and Rs. 165 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "2.09:1 and Rs. 180 lakh",
                    "score": 10,
                    "feedback": "Current Ratio = Current Assets / Current Liabilities."
                },
                {
                    "text": "0.50:1 and Rs. 0 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "2.09:1 and Rs. 345 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q5) Under the Insolvency and Bankruptcy Code (IBC), what is the maximum time limit for completing the Corporate Insolvency Resolution Process (CIRP)?",
            "options": [
                {
                    "text": "365 days",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "330 days (including extensions and legal processes)",
                    "score": 10,
                    "feedback": "The outer limit under IBC including legal proceedings is 330 days."
                },
                {
                    "text": "270 days",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "180 days",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q6) Which credit appraisal aspect assesses the borrower's market demand, competitive position, and industry growth prospects?",
            "options": [
                {
                    "text": "Technical & Commercial Viability",
                    "score": 10,
                    "feedback": "Commercial viability evaluates market potential and demand forecasts."
                },
                {
                    "text": "Financial Appraisal",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Management Appraisal",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Regulatory Appraisal",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q7) In credit analysis, what does a high Debt-to-Equity ratio indicate?",
            "options": [
                {
                    "text": "High profitability and profit margin",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Low interest expense liabilities",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Excellent short-term liquidity",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "High leverage and higher financial risk for lenders",
                    "score": 10,
                    "feedback": "High debt-equity indicates substantial debt relative to equity, increasing financial risk."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q8) What is the purpose of 'Credit Monitoring' in banks?",
            "options": [
                {
                    "text": "To hire external recovery agents",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "To ensure timely interest payments, track end-use of funds, and identify early warning signs of distress",
                    "score": 10,
                    "feedback": "Credit monitoring tracks loan health post-disbursement."
                },
                {
                    "text": "To appraisal new home loan files",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "To write off bad loans",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q9) Under the RBI framework, an asset is classified as non-performing (NPA) if interest or principal is overdue for more than:",
            "options": [
                {
                    "text": "90 days",
                    "score": 10,
                    "feedback": "The standard commercial bank overdue threshold for NPA is 90 days."
                },
                {
                    "text": "120 days",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "180 days",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "60 days",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q10) What does the 'DSCR' formula represent in loan appraisal?",
            "options": [
                {
                    "text": "(Net Profit + Depreciation + Interest) / (Interest + Principal Repayment)",
                    "score": 10,
                    "feedback": "DSCR is cash flow available for debt service divided by debt service requirements."
                },
                {
                    "text": "Current Assets / Current Liabilities",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Total Debt / Shareholders Equity",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Operating Profit / Interest Expense",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q11) The contribution of the Tandon Committee Method 2 requires the borrower to contribute 25% of:",
            "options": [
                {
                    "text": "Working Capital Gap",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Projected Sales Turnover",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Total Current Assets",
                    "score": 10,
                    "feedback": "Method 2 requires the borrower to fund 25% of total current assets from long-term sources."
                },
                {
                    "text": "Total Liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q12) Which of the following is an early warning signal of potential default in a corporate borrower?",
            "options": [
                {
                    "text": "Frequent bouncing of cheques and delay in filing stock statements",
                    "score": 10,
                    "feedback": "Cheque bouncing indicates cash flow distress and is a key early warning sign."
                },
                {
                    "text": "Upgrading the company's accounting software",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "An upgrade in credit rating by an external agency",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "An increase in cash deposits at bank branches",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q13) The ratio that measures the capability of the firm to meet its interest commitments out of operating profits is:",
            "options": [
                {
                    "text": "Asset Turnover Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Current Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Debt Service Coverage Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Interest Coverage Ratio",
                    "score": 10,
                    "feedback": "Interest Coverage = EBIT / Interest Expense."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q14) In project finance, 'Sensitivity Analysis' is used to:",
            "options": [
                {
                    "text": "Audit the compliance processes of the borrower",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Establish the credit rating grade",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculate the exact current ratio of the firm",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Test how project viability changes with shifts in key variables like cost or sales price",
                    "score": 10,
                    "feedback": "Sensitivity analysis measures risk impact from variable shifts."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q15) A loan for which the repayment period exceeds 3 to 7 years is classified as a:",
            "options": [
                {
                    "text": "Term Loan",
                    "score": 10,
                    "feedback": "Term loans finance capital expenditures and have long-term tenors."
                },
                {
                    "text": "Cash Credit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Working Capital Demand Loan",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Overdraft",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q16) Under the IBC, the committee of creditors (CoC) must approve a resolution plan by a vote of:",
            "options": [
                {
                    "text": "75% or more of voting share",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "66% or more of voting share",
                    "score": 10,
                    "feedback": "IBC requires a 66% majority vote of the CoC for approving key decisions."
                },
                {
                    "text": "50% or more of voting share",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "100% of voting share",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q17) Which ratio is a strict measure of immediate liquidity, excluding inventory from current assets?",
            "options": [
                {
                    "text": "Inventory Turnover Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Solvency Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Current Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Quick Ratio / Acid Test Ratio",
                    "score": 10,
                    "feedback": "Quick Ratio = (Current Assets - Inventory) / Current Liabilities."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q18) What does a Debt Service Coverage Ratio (DSCR) of less than 1.0 indicate?",
            "options": [
                {
                    "text": "The borrower has surplus cash flow for expansion",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The interest coverage is excellent",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The company has zero debt liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The borrower's cash flow is insufficient to cover debt service obligations",
                    "score": 10,
                    "feedback": "DSCR < 1.0 means net operating income doesn't cover interest and principal."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q19) Which working capital assessment method is suitable for small borrowers up to a limit of Rs. 5 Crore, based on projected turnover?",
            "options": [
                {
                    "text": "Cash Budget Method",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "MPBF Method 2",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Nayak Committee Method (Turnover Method)",
                    "score": 10,
                    "feedback": "Nayak Committee recommends 20% of projected turnover as bank finance for small businesses."
                },
                {
                    "text": "Tandon Committee Method 1",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q20) What represents 'End-use verification' in bank credit audits?",
            "options": [
                {
                    "text": "Updating the customer's KYC details",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Auditing branch officer salaries",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Closing the customer's savings account",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Verifying that the disbursed loan funds were utilized strictly for the sanctioned purpose",
                    "score": 10,
                    "feedback": "End-use verification prevents diversion of funds."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q21) Which document contains details of the credit terms, covenants, repayment schedule, and interest rates agreed between bank and borrower?",
            "options": [
                {
                    "text": "Sanction Letter / Loan Agreement",
                    "score": 10,
                    "feedback": "The loan agreement binds both parties to the sanctioned credit terms."
                },
                {
                    "text": "Balance Sheet",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Stock Statement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Credit Report",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q22) A corporate borrower has Current Assets of Rs. 500 lakh and Current Liabilities of Rs. 250 lakh. What is the Net Working Capital?",
            "options": [
                {
                    "text": "Rs. 750 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 0 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 500 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 250 lakh",
                    "score": 10,
                    "feedback": "NWC = CA - CL = 500 - 250 = 250 lakh."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q23) Which collateral security type involves the bank taking constructive possession of moving goods/stocks while ownership remains with the borrower?",
            "options": [
                {
                    "text": "Pledge",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Mortgage",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Lien",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Hypothecation",
                    "score": 10,
                    "feedback": "Hypothecation gives charge over moving assets where possession stays with the borrower."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q24) The mechanism of restructuring corporate debts outside legal insolvency courts by mutual agreement of lenders is:",
            "options": [
                {
                    "text": "Prudential Framework for Resolution of Stressed Assets (RBI)",
                    "score": 10,
                    "feedback": "The RBI Prudential Framework outlines out-of-court restructuring mechanisms."
                },
                {
                    "text": "Corporate Insolvency Resolution Process",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Bankruptcy Proceedings",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "SARFAESI Enforcement",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ABFM - Module C] (Q25) What is the provisioning rate for a doubtful asset in the D1 category (doubtful up to 1 year) for the secured portion?",
            "options": [
                {
                    "text": "100%",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "40%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "15%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "25%",
                    "score": 10,
                    "feedback": "Secured doubtful provisioning rates: D1 (up to 1 yr) is 25%, D2 (1-3 yrs) is 40%, D3 (over 3 yrs) is 100%."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q1) The responsibility for establishing a compliance culture and policy in commercial banks lies with:",
            "options": [
                {
                    "text": "The Board of Directors",
                    "score": 10,
                    "feedback": "The Board of Directors approves the compliance policy and oversees implementation."
                },
                {
                    "text": "The Chief Compliance Officer",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The Managing Director exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The Head of Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q2) In corporate governance, what does the 'Three Lines of Defense' model represent in risk management?",
            "options": [
                {
                    "text": "Credit, Market, and Operational Risk teams",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "RBI, Board of Directors, and General Public",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Front Office, Mid Office, and Back Office",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Business Operations (1st), Risk & Compliance (2nd), and Internal Audit (3rd)",
                    "score": 10,
                    "feedback": "First line owns risk, second line oversees, third line provides independent assurance."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q3) Whistleblower policies in banks are designed to:",
            "options": [
                {
                    "text": "Protect employees who report illegal or unethical behavior from retaliation",
                    "score": 10,
                    "feedback": "Whistleblower frameworks ensure safe reporting channels for employees."
                },
                {
                    "text": "Publish bank interest rates in newspapers",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Monitor customer ATM card transactions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Automate branch customer queues",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q4) The compliance audit function provides independent assurance on compliance to:",
            "options": [
                {
                    "text": "The Chief Compliance Officer",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The Managing Director & CEO",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The branch managers",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "Compliance audit reports directly to the Audit Committee of the Board."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q5) Under RBI corporate governance rules, what is the maximum age limit for a non-executive director on the board of a bank?",
            "options": [
                {
                    "text": "75 years",
                    "score": 10,
                    "feedback": "RBI guidelines cap the age of non-executive bank directors at 75 years."
                },
                {
                    "text": "80 years",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "70 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "65 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q6) Which of the following is a key component of a bank's GRC system?",
            "options": [
                {
                    "text": "Risk identification, compliance monitoring, and governance reporting",
                    "score": 10,
                    "feedback": "GRC integrates governance, risk, and regulatory compliance."
                },
                {
                    "text": "Branch counter cash transactions",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Online customer advertising",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Human resource recruitment profiles",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q7) The Chief Compliance Officer (CCO) in commercial banks must be appointed for a minimum tenure of:",
            "options": [
                {
                    "text": "1 year",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "5 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "2 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "3 years",
                    "score": 10,
                    "feedback": "RBI guidelines specify a minimum tenure of 3 years for the CCO to ensure continuity and independence."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q8) Which committee is responsible for reviewing and resolving issues related to employee grievances and corporate ethics at the board level?",
            "options": [
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Credit Sanctioning Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Nomination and Remuneration Committee / Board Ethics Committee",
                    "score": 10,
                    "feedback": "Ethics and board composition fall under Nomination & Remuneration/Ethics Committee."
                },
                {
                    "text": "Risk Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q9) In public sector banks, who conducts investigation into allegations of corruption against senior officials?",
            "options": [
                {
                    "text": "Central Vigilance Commission (CVC) / Central Bureau of Investigation (CBI)",
                    "score": 10,
                    "feedback": "CVC and CBI handle vigilance and corruption checks for senior officers."
                },
                {
                    "text": "RBI Supervision Department",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Vigilance Officer of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q10) What represents 'Compliance Risk' in commercial banking?",
            "options": [
                {
                    "text": "The risk of capital inadequacy in treasury trading",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The risk of borrower default",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The risk of legal or regulatory sanctions, financial loss, or reputation damage due to failure to comply with laws",
                    "score": 10,
                    "feedback": "Compliance risk is the consequence of failing to adhere to regulatory mandates."
                },
                {
                    "text": "The risk of staff turnover",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q11) Which report must banks submit periodically to the RBI to confirm compliance with regulatory guidelines?",
            "options": [
                {
                    "text": "Annual General Report",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Stock Statement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Credit Bureau Ledger",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Compliance Certificate / Compliance Returns",
                    "score": 10,
                    "feedback": "Banks submit compliance certificates confirming adherence to RBI guidelines."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q12) The independent evaluation of a bank's compliance with laws, regulations, and internal codes is called:",
            "options": [
                {
                    "text": "Vigilance Inspection",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Compliance Audit",
                    "score": 10,
                    "feedback": "Compliance audit focuses on regulatory and legislative conformity."
                },
                {
                    "text": "Concurrent Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q13) Under RBI guidelines, the CCO's performance is reviewed annually by:",
            "options": [
                {
                    "text": "The Chief Financial Officer",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The Board of Directors / Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "The ACB or Board reviews the CCO to preserve reporting independence."
                },
                {
                    "text": "The MD & CEO exclusively",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "External regulatory auditors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q14) The system of rules, practices, and processes by which a bank is directed and controlled is:",
            "options": [
                {
                    "text": "Compliance Auditing",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Vigilance Control",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Risk Management",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Corporate Governance",
                    "score": 10,
                    "feedback": "Corporate governance balances the interests of shareholders, management, customers, and regulators."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q15) Whistleblower reports in commercial banks must be submitted to the:",
            "options": [
                {
                    "text": "Vigilance inspector of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "General Public via press releases",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Branch Manager",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Designated Whistleblowing Officer / Chairman of the Audit Committee",
                    "score": 10,
                    "feedback": "Whistleblowing channels direct reports to CCO, CVO, or Chairman of Audit Committee."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q16) The compliance function in banks is categorized as a:",
            "options": [
                {
                    "text": "Revenue-generating function",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Control function",
                    "score": 10,
                    "feedback": "Compliance is a core internal control function."
                },
                {
                    "text": "Operational customer service function",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Marketing function",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q17) Which board committee oversees the implementation of risk management policies and capital adequacy strategies?",
            "options": [
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Risk Management Committee of the Board (RMCB)",
                    "score": 10,
                    "feedback": "RMCB manages enterprise-wide risk strategies."
                },
                {
                    "text": "Nomination Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q18) In the context of vigilance, 'Concurrent Audit' helps banks by:",
            "options": [
                {
                    "text": "Advertising deposit schemes",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Identifying irregularities and compliance gaps in branch transactions in real-time",
                    "score": 10,
                    "feedback": "Concurrent audit is a parallel verification process to catch transaction gaps early."
                },
                {
                    "text": "Conducting annual board elections",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Formulating credit policies",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q19) The regulatory body that coordinates with IIBF to verify bank compliance certifications is:",
            "options": [
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "RBI is the primary commercial bank regulator in India."
                },
                {
                    "text": "Securities and Exchange Board of India (SEBI)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q20) A bank officer who fails to verify customer identity under KYC norms exposes the bank to:",
            "options": [
                {
                    "text": "Market and liquidity risks",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Compliance and legal risks under PMLA",
                    "score": 10,
                    "feedback": "Failing KYC violates AML/PMLA regulations, creating severe compliance risk."
                },
                {
                    "text": "Credit default risk of retail depositors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Interest rate sensitivity risks",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q21) Under corporate governance norms, the Audit Committee of the Board (ACB) must consist of:",
            "options": [
                {
                    "text": "A majority of independent directors",
                    "score": 10,
                    "feedback": "To maintain independence, the ACB must be dominated by independent directors."
                },
                {
                    "text": "Executive directors only",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Representatives of trade unions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "RBI nominees exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q22) The document that defines the authorities, responsibilities, and reporting relationships of the compliance function in a bank is the:",
            "options": [
                {
                    "text": "Compliance Charter / Compliance Policy",
                    "score": 10,
                    "feedback": "The compliance charter/policy establishes the function's mandate."
                },
                {
                    "text": "Annual Report",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Articles of Association",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Branch Operating Manual",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q23) Which vigilance audit is performed retrospectively to examine senior executive credit decisions?",
            "options": [
                {
                    "text": "Vigilance Audit / Special Investigation",
                    "score": 10,
                    "feedback": "Vigilance audits investigate specific instances of administrative lapses or corruption."
                },
                {
                    "text": "Concurrent Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Compliance Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q24) Corporate governance failures in banks typically lead to:",
            "options": [
                {
                    "text": "An increase in stock valuations",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Regulatory penalties, reputational damage, and loss of depositor trust",
                    "score": 10,
                    "feedback": "Bad governance compromises banking integrity, triggering severe trust loss."
                },
                {
                    "text": "An automatic increase in credit limits",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Immediate merger with the central bank",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ABFM - Module D] (Q25) The compliance officer must possess which profile to qualify under RBI guidelines?",
            "options": [
                {
                    "text": "Good understanding of banking regulations, legal frameworks, and clean service record",
                    "score": 10,
                    "feedback": "Regulatory knowledge and high professional integrity are prerequisite for the CCO."
                },
                {
                    "text": "Highest customer loan sourcing record",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "External IT auditing certification only",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Degree in marketing management",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        }
    ],
    "BRBL": [
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q1) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q2) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q3) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q4) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q5) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q6) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q7) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q8) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q9) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q10) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q11) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q12) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q13) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q14) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q15) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q16) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q17) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q18) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q19) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q20) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q21) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q22) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q23) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q24) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[BRBL - Module A] (Q25) Under Section 21 of the Banking Regulation Act, 1949, who has the power to determine the policy in relation to advances by banking companies?",
            "options": [
                {
                    "text": "Board of Directors of the respective bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "Section 21 empowers the RBI to direct credit and lending policy in public interest."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q1) According to Herzberg's Two-Factor theory, which of the following is classified as a Hygiene factor?",
            "options": [
                {
                    "text": "Work Interest",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Company Policy and Salary",
                    "score": 10,
                    "feedback": "Hygiene factors prevent dissatisfaction; motivators (growth, responsibility, recognition) drive satisfaction."
                },
                {
                    "text": "Responsibility",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Recognition",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q2) Under the Thomas-Kilmann conflict mode, high assertiveness and low cooperativeness represents:",
            "options": [
                {
                    "text": "Competing",
                    "score": 10,
                    "feedback": "Competing is assertive and uncooperative."
                },
                {
                    "text": "Accommodating",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Avoiding",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Collaborating",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q3) What is the primary role of a '360-degree performance appraisal' system?",
            "options": [
                {
                    "text": "Conducting customer experience satisfaction audits",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Auditing branch accounting books",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ranking employees on a bell-curve",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Gathering performance feedback from supervisors, peers, subordinates, and self",
                    "score": 10,
                    "feedback": "360-degree appraisal gathers feedback from all angles."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q4) Which of the following describes McGregor's 'Theory Y' assumption?",
            "options": [
                {
                    "text": "Employees only work for financial rewards",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Employees are lazy, dislike work, and require close supervision",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Employees are self-motivated, creative, and seek responsibility",
                    "score": 10,
                    "feedback": "Theory Y assumes workers are naturally motivated."
                },
                {
                    "text": "Employees require military discipline",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q5) In organizational design, 'Span of Control' refers to:",
            "options": [
                {
                    "text": "The geographical spread of the branches",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The credit approval limit of the manager",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The number of subordinates reporting directly to a single manager",
                    "score": 10,
                    "feedback": "Span of control is the manager-to-subordinate ratio."
                },
                {
                    "text": "The vertical hierarchy levels of the bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q6) Which of the following is NOT one of Maslow's hierarchy of needs?",
            "options": [
                {
                    "text": "Self-Actualization Needs",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Physiological Needs",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Hygiene Needs",
                    "score": 10,
                    "feedback": "Hygiene needs is from Herzberg, not Maslow."
                },
                {
                    "text": "Social Needs",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q7) The process of teaching employees the skills and knowledge needed to perform their current job is:",
            "options": [
                {
                    "text": "Development",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Appraisal",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Education",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Training",
                    "score": 10,
                    "feedback": "Training is job-specific and short-term; development is long-term career-oriented."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q8) Which of the following is a primary objective of Job Evaluation?",
            "options": [
                {
                    "text": "Screening prospective candidates",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Creating employee hybrid schedules",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rating individual performance levels",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Determining the relative worth of different jobs to set fair compensation",
                    "score": 10,
                    "feedback": "Job evaluation determines job value to establish wage structures."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q9) Under Vroom's Expectancy Theory, motivation is a product of:",
            "options": [
                {
                    "text": "Hygiene and Motivators",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reward and Punishment",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Expectancy, Instrumentality, and Valence",
                    "score": 10,
                    "feedback": "Motivation = E * I * V."
                },
                {
                    "text": "Need for Achievement and Power",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q10) In communication, the process of converting a message into symbolic form is called:",
            "options": [
                {
                    "text": "Transmission",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Encoding",
                    "score": 10,
                    "feedback": "Encoding converts ideas into messages."
                },
                {
                    "text": "Decoding",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Feedback",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q11) Which leadership style involves the leader making all decisions without consulting subordinates?",
            "options": [
                {
                    "text": "Autocratic",
                    "score": 10,
                    "feedback": "Autocratic leaders make decisions unilaterally."
                },
                {
                    "text": "Democratic",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Transformational",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Laissez-faire",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q12) An organizational culture characterized by high flexibility and internal focus is called a:",
            "options": [
                {
                    "text": "Adhocracy Culture",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Hierarchical Culture",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Market Culture",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Clan Culture",
                    "score": 10,
                    "feedback": "Clan culture focuses on internal maintenance with flexibility, concern for people, and sensitivity."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q13) The psychological contract refers to:",
            "options": [
                {
                    "text": "The POSH guidelines document",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The collective bargaining agreement",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The signed employment agreement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unwritten mutual expectations between an employee and the organization",
                    "score": 10,
                    "feedback": "Psychological contracts are subjective, unwritten expectations."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q14) Which of the following describes the 'Halo Effect' in performance appraisal?",
            "options": [
                {
                    "text": "Focusing only on recent events",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Comparing employees against each other",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rating all employees as average",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Allowing one outstanding trait to influence the overall evaluation of an individual",
                    "score": 10,
                    "feedback": "Halo effect is when one positive attribute skews the entire appraisal."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q15) The systematic process of identifying, measuring, and developing the performance of individuals and teams is:",
            "options": [
                {
                    "text": "Performance Management",
                    "score": 10,
                    "feedback": "Performance management is the comprehensive, ongoing process."
                },
                {
                    "text": "Performance Appraisal",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Human Resource Planning",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Job Design",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q16) Which of the following is a career development stage characterized by stabilizing and consolidating one's position?",
            "options": [
                {
                    "text": "Exploration Stage",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Decline Stage",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Establishment Stage",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Maintenance Stage",
                    "score": 10,
                    "feedback": "Maintenance is maintaining security and status in one's career."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q17) Under the Thomas-Kilmann conflict mode, high cooperativeness and low assertiveness represents:",
            "options": [
                {
                    "text": "Collaborating",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Avoiding",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Competing",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Accommodating",
                    "score": 10,
                    "feedback": "Accommodating prioritizes others' concerns over one's own."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q18) What is the primary focus of 'Human Resource Planning' (HRP)?",
            "options": [
                {
                    "text": "Conducting training sessions",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ensuring the right number and kind of people are available at the right time",
                    "score": 10,
                    "feedback": "HRP matches labor supply with demand."
                },
                {
                    "text": "Designing office seating arrangements",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Calculating the bank's payroll tax liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q19) The degree to which an employee identifies with the organization and is committed to its goals is:",
            "options": [
                {
                    "text": "Job Involvement",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Employee Engagement",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Job Satisfaction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Organizational Commitment",
                    "score": 10,
                    "feedback": "Organizational commitment represents the bond with the institution."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q20) Which of the following is a barrier to effective communication representing jargon or vocabulary differences?",
            "options": [
                {
                    "text": "Organizational Barrier",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Psychological Barrier",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Physical Barrier",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Semantic Barrier",
                    "score": 10,
                    "feedback": "Semantic barriers arise from language and word meaning differences."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q21) In training, what does 'On-the-job training' (OJT) involve?",
            "options": [
                {
                    "text": "Attending external university lectures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Participating in simulation roleplays",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Learning the job by performing it in the actual workplace under supervision",
                    "score": 10,
                    "feedback": "OJT takes place at the actual workstation."
                },
                {
                    "text": "Completing digital modules at home",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q22) According to Alderfer's ERG theory, the three categories of core needs are:",
            "options": [
                {
                    "text": "Energy, Relations, and Work",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Existence, Relatedness, and Growth",
                    "score": 10,
                    "feedback": "ERG stands for Existence, Relatedness, and Growth."
                },
                {
                    "text": "Equity, Reward, and Goals",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Esteem, Respect, and Governance",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q23) The tendency of appraisers to rate all employees near the center of the scale is known as:",
            "options": [
                {
                    "text": "Severity Error",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Leniency Error",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Recency Error",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Central Tendency Error",
                    "score": 10,
                    "feedback": "Central tendency avoids high/low ratings, marking everyone average."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q24) Which of the following represents 'Knowledge Management' in banks?",
            "options": [
                {
                    "text": "Ensuring employee credentials verification",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Systematic capturing, storing, and sharing of organizational insights and information",
                    "score": 10,
                    "feedback": "Knowledge management treats institutional knowledge as an asset."
                },
                {
                    "text": "Locking study materials in physical vaults",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Restricting data access to the Board only",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[BRBL - Module B] (Q25) The form of learning where behavior is modified by its consequences (rewards/punishments) is:",
            "options": [
                {
                    "text": "Operant Conditioning",
                    "score": 10,
                    "feedback": "Operant conditioning (Skinner) uses reinforcement to shape behavior."
                },
                {
                    "text": "Classical Conditioning",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Social Learning",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Cognitive Learning",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q1) In working capital financing, the Net Working Capital (NWC) is calculated as:",
            "options": [
                {
                    "text": "Total Assets - Total Liabilities",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Net Profit + Depreciation",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Long Term Funds - Fixed Assets",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Current Assets - Current Liabilities",
                    "score": 10,
                    "feedback": "NWC represents short-term liquidity, Current Assets minus Current Liabilities."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q2) Under the Tandon Committee Method 1 of working capital limit, the borrower must contribute what percentage of the Working Capital Gap?",
            "options": [
                {
                    "text": "25%",
                    "score": 10,
                    "feedback": "Method 1 requires a 25% borrower contribution from long-term sources."
                },
                {
                    "text": "15%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "40%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "50%",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q3) What is the primary indicator used to assess the debt-servicing capability of a borrower for a long-term project loan?",
            "options": [
                {
                    "text": "Interest Coverage Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Debt-Equity Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Current Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Debt Service Coverage Ratio (DSCR)",
                    "score": 10,
                    "feedback": "DSCR measures the cash available to pay debt interest and principal."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q4) A company has Current Assets of Rs. 345 lakh and Current Liabilities of Rs. 165 lakh. What is the Current Ratio?",
            "options": [
                {
                    "text": "0.50:1 and Rs. 0 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "1.00:1 and Rs. 165 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "2.09:1 and Rs. 345 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "2.09:1 and Rs. 180 lakh",
                    "score": 10,
                    "feedback": "Current Ratio = Current Assets / Current Liabilities."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q5) Under the Insolvency and Bankruptcy Code (IBC), what is the maximum time limit for completing the Corporate Insolvency Resolution Process (CIRP)?",
            "options": [
                {
                    "text": "365 days",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "270 days",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "180 days",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "330 days (including extensions and legal processes)",
                    "score": 10,
                    "feedback": "The outer limit under IBC including legal proceedings is 330 days."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q6) Which credit appraisal aspect assesses the borrower's market demand, competitive position, and industry growth prospects?",
            "options": [
                {
                    "text": "Management Appraisal",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Technical & Commercial Viability",
                    "score": 10,
                    "feedback": "Commercial viability evaluates market potential and demand forecasts."
                },
                {
                    "text": "Regulatory Appraisal",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Financial Appraisal",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q7) In credit analysis, what does a high Debt-to-Equity ratio indicate?",
            "options": [
                {
                    "text": "Low interest expense liabilities",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Excellent short-term liquidity",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "High leverage and higher financial risk for lenders",
                    "score": 10,
                    "feedback": "High debt-equity indicates substantial debt relative to equity, increasing financial risk."
                },
                {
                    "text": "High profitability and profit margin",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q8) What is the purpose of 'Credit Monitoring' in banks?",
            "options": [
                {
                    "text": "To write off bad loans",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "To appraisal new home loan files",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "To ensure timely interest payments, track end-use of funds, and identify early warning signs of distress",
                    "score": 10,
                    "feedback": "Credit monitoring tracks loan health post-disbursement."
                },
                {
                    "text": "To hire external recovery agents",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q9) Under the RBI framework, an asset is classified as non-performing (NPA) if interest or principal is overdue for more than:",
            "options": [
                {
                    "text": "120 days",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "60 days",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "180 days",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "90 days",
                    "score": 10,
                    "feedback": "The standard commercial bank overdue threshold for NPA is 90 days."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q10) What does the 'DSCR' formula represent in loan appraisal?",
            "options": [
                {
                    "text": "(Net Profit + Depreciation + Interest) / (Interest + Principal Repayment)",
                    "score": 10,
                    "feedback": "DSCR is cash flow available for debt service divided by debt service requirements."
                },
                {
                    "text": "Total Debt / Shareholders Equity",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Current Assets / Current Liabilities",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Operating Profit / Interest Expense",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q11) The contribution of the Tandon Committee Method 2 requires the borrower to contribute 25% of:",
            "options": [
                {
                    "text": "Total Current Assets",
                    "score": 10,
                    "feedback": "Method 2 requires the borrower to fund 25% of total current assets from long-term sources."
                },
                {
                    "text": "Working Capital Gap",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Total Liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Projected Sales Turnover",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q12) Which of the following is an early warning signal of potential default in a corporate borrower?",
            "options": [
                {
                    "text": "An increase in cash deposits at bank branches",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "An upgrade in credit rating by an external agency",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Frequent bouncing of cheques and delay in filing stock statements",
                    "score": 10,
                    "feedback": "Cheque bouncing indicates cash flow distress and is a key early warning sign."
                },
                {
                    "text": "Upgrading the company's accounting software",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q13) The ratio that measures the capability of the firm to meet its interest commitments out of operating profits is:",
            "options": [
                {
                    "text": "Interest Coverage Ratio",
                    "score": 10,
                    "feedback": "Interest Coverage = EBIT / Interest Expense."
                },
                {
                    "text": "Current Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Asset Turnover Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Debt Service Coverage Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q14) In project finance, 'Sensitivity Analysis' is used to:",
            "options": [
                {
                    "text": "Establish the credit rating grade",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Test how project viability changes with shifts in key variables like cost or sales price",
                    "score": 10,
                    "feedback": "Sensitivity analysis measures risk impact from variable shifts."
                },
                {
                    "text": "Audit the compliance processes of the borrower",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Calculate the exact current ratio of the firm",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q15) A loan for which the repayment period exceeds 3 to 7 years is classified as a:",
            "options": [
                {
                    "text": "Term Loan",
                    "score": 10,
                    "feedback": "Term loans finance capital expenditures and have long-term tenors."
                },
                {
                    "text": "Cash Credit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Working Capital Demand Loan",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Overdraft",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q16) Under the IBC, the committee of creditors (CoC) must approve a resolution plan by a vote of:",
            "options": [
                {
                    "text": "50% or more of voting share",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "66% or more of voting share",
                    "score": 10,
                    "feedback": "IBC requires a 66% majority vote of the CoC for approving key decisions."
                },
                {
                    "text": "75% or more of voting share",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "100% of voting share",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q17) Which ratio is a strict measure of immediate liquidity, excluding inventory from current assets?",
            "options": [
                {
                    "text": "Solvency Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Inventory Turnover Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Current Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Quick Ratio / Acid Test Ratio",
                    "score": 10,
                    "feedback": "Quick Ratio = (Current Assets - Inventory) / Current Liabilities."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q18) What does a Debt Service Coverage Ratio (DSCR) of less than 1.0 indicate?",
            "options": [
                {
                    "text": "The interest coverage is excellent",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The borrower's cash flow is insufficient to cover debt service obligations",
                    "score": 10,
                    "feedback": "DSCR < 1.0 means net operating income doesn't cover interest and principal."
                },
                {
                    "text": "The borrower has surplus cash flow for expansion",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The company has zero debt liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q19) Which working capital assessment method is suitable for small borrowers up to a limit of Rs. 5 Crore, based on projected turnover?",
            "options": [
                {
                    "text": "Nayak Committee Method (Turnover Method)",
                    "score": 10,
                    "feedback": "Nayak Committee recommends 20% of projected turnover as bank finance for small businesses."
                },
                {
                    "text": "MPBF Method 2",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Cash Budget Method",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Tandon Committee Method 1",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q20) What represents 'End-use verification' in bank credit audits?",
            "options": [
                {
                    "text": "Updating the customer's KYC details",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Auditing branch officer salaries",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Verifying that the disbursed loan funds were utilized strictly for the sanctioned purpose",
                    "score": 10,
                    "feedback": "End-use verification prevents diversion of funds."
                },
                {
                    "text": "Closing the customer's savings account",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q21) Which document contains details of the credit terms, covenants, repayment schedule, and interest rates agreed between bank and borrower?",
            "options": [
                {
                    "text": "Credit Report",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Sanction Letter / Loan Agreement",
                    "score": 10,
                    "feedback": "The loan agreement binds both parties to the sanctioned credit terms."
                },
                {
                    "text": "Balance Sheet",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Stock Statement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q22) A corporate borrower has Current Assets of Rs. 500 lakh and Current Liabilities of Rs. 250 lakh. What is the Net Working Capital?",
            "options": [
                {
                    "text": "Rs. 750 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 500 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 0 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 250 lakh",
                    "score": 10,
                    "feedback": "NWC = CA - CL = 500 - 250 = 250 lakh."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q23) Which collateral security type involves the bank taking constructive possession of moving goods/stocks while ownership remains with the borrower?",
            "options": [
                {
                    "text": "Lien",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Hypothecation",
                    "score": 10,
                    "feedback": "Hypothecation gives charge over moving assets where possession stays with the borrower."
                },
                {
                    "text": "Pledge",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Mortgage",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q24) The mechanism of restructuring corporate debts outside legal insolvency courts by mutual agreement of lenders is:",
            "options": [
                {
                    "text": "Bankruptcy Proceedings",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Corporate Insolvency Resolution Process",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "SARFAESI Enforcement",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Prudential Framework for Resolution of Stressed Assets (RBI)",
                    "score": 10,
                    "feedback": "The RBI Prudential Framework outlines out-of-court restructuring mechanisms."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[BRBL - Module C] (Q25) What is the provisioning rate for a doubtful asset in the D1 category (doubtful up to 1 year) for the secured portion?",
            "options": [
                {
                    "text": "15%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "25%",
                    "score": 10,
                    "feedback": "Secured doubtful provisioning rates: D1 (up to 1 yr) is 25%, D2 (1-3 yrs) is 40%, D3 (over 3 yrs) is 100%."
                },
                {
                    "text": "40%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "100%",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q1) The responsibility for establishing a compliance culture and policy in commercial banks lies with:",
            "options": [
                {
                    "text": "The Managing Director exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The Board of Directors",
                    "score": 10,
                    "feedback": "The Board of Directors approves the compliance policy and oversees implementation."
                },
                {
                    "text": "The Head of Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The Chief Compliance Officer",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q2) In corporate governance, what does the 'Three Lines of Defense' model represent in risk management?",
            "options": [
                {
                    "text": "Business Operations (1st), Risk & Compliance (2nd), and Internal Audit (3rd)",
                    "score": 10,
                    "feedback": "First line owns risk, second line oversees, third line provides independent assurance."
                },
                {
                    "text": "Front Office, Mid Office, and Back Office",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "RBI, Board of Directors, and General Public",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Credit, Market, and Operational Risk teams",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q3) Whistleblower policies in banks are designed to:",
            "options": [
                {
                    "text": "Monitor customer ATM card transactions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Automate branch customer queues",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Publish bank interest rates in newspapers",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Protect employees who report illegal or unethical behavior from retaliation",
                    "score": 10,
                    "feedback": "Whistleblower frameworks ensure safe reporting channels for employees."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q4) The compliance audit function provides independent assurance on compliance to:",
            "options": [
                {
                    "text": "The Managing Director & CEO",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The Chief Compliance Officer",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "Compliance audit reports directly to the Audit Committee of the Board."
                },
                {
                    "text": "The branch managers",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q5) Under RBI corporate governance rules, what is the maximum age limit for a non-executive director on the board of a bank?",
            "options": [
                {
                    "text": "65 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "75 years",
                    "score": 10,
                    "feedback": "RBI guidelines cap the age of non-executive bank directors at 75 years."
                },
                {
                    "text": "70 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "80 years",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q6) Which of the following is a key component of a bank's GRC system?",
            "options": [
                {
                    "text": "Risk identification, compliance monitoring, and governance reporting",
                    "score": 10,
                    "feedback": "GRC integrates governance, risk, and regulatory compliance."
                },
                {
                    "text": "Branch counter cash transactions",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Human resource recruitment profiles",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Online customer advertising",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q7) The Chief Compliance Officer (CCO) in commercial banks must be appointed for a minimum tenure of:",
            "options": [
                {
                    "text": "1 year",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "2 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "3 years",
                    "score": 10,
                    "feedback": "RBI guidelines specify a minimum tenure of 3 years for the CCO to ensure continuity and independence."
                },
                {
                    "text": "5 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q8) Which committee is responsible for reviewing and resolving issues related to employee grievances and corporate ethics at the board level?",
            "options": [
                {
                    "text": "Nomination and Remuneration Committee / Board Ethics Committee",
                    "score": 10,
                    "feedback": "Ethics and board composition fall under Nomination & Remuneration/Ethics Committee."
                },
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Risk Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Credit Sanctioning Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q9) In public sector banks, who conducts investigation into allegations of corruption against senior officials?",
            "options": [
                {
                    "text": "Indian Banks Association",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Vigilance Officer of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "RBI Supervision Department",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Central Vigilance Commission (CVC) / Central Bureau of Investigation (CBI)",
                    "score": 10,
                    "feedback": "CVC and CBI handle vigilance and corruption checks for senior officers."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q10) What represents 'Compliance Risk' in commercial banking?",
            "options": [
                {
                    "text": "The risk of legal or regulatory sanctions, financial loss, or reputation damage due to failure to comply with laws",
                    "score": 10,
                    "feedback": "Compliance risk is the consequence of failing to adhere to regulatory mandates."
                },
                {
                    "text": "The risk of borrower default",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The risk of capital inadequacy in treasury trading",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The risk of staff turnover",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q11) Which report must banks submit periodically to the RBI to confirm compliance with regulatory guidelines?",
            "options": [
                {
                    "text": "Credit Bureau Ledger",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Stock Statement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Compliance Certificate / Compliance Returns",
                    "score": 10,
                    "feedback": "Banks submit compliance certificates confirming adherence to RBI guidelines."
                },
                {
                    "text": "Annual General Report",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q12) The independent evaluation of a bank's compliance with laws, regulations, and internal codes is called:",
            "options": [
                {
                    "text": "Compliance Audit",
                    "score": 10,
                    "feedback": "Compliance audit focuses on regulatory and legislative conformity."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Vigilance Inspection",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Concurrent Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q13) Under RBI guidelines, the CCO's performance is reviewed annually by:",
            "options": [
                {
                    "text": "The Chief Financial Officer",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "External regulatory auditors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The MD & CEO exclusively",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The Board of Directors / Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "The ACB or Board reviews the CCO to preserve reporting independence."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q14) The system of rules, practices, and processes by which a bank is directed and controlled is:",
            "options": [
                {
                    "text": "Corporate Governance",
                    "score": 10,
                    "feedback": "Corporate governance balances the interests of shareholders, management, customers, and regulators."
                },
                {
                    "text": "Vigilance Control",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Risk Management",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Compliance Auditing",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q15) Whistleblower reports in commercial banks must be submitted to the:",
            "options": [
                {
                    "text": "Branch Manager",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Vigilance inspector of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "General Public via press releases",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Designated Whistleblowing Officer / Chairman of the Audit Committee",
                    "score": 10,
                    "feedback": "Whistleblowing channels direct reports to CCO, CVO, or Chairman of Audit Committee."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q16) The compliance function in banks is categorized as a:",
            "options": [
                {
                    "text": "Marketing function",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Revenue-generating function",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Operational customer service function",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Control function",
                    "score": 10,
                    "feedback": "Compliance is a core internal control function."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q17) Which board committee oversees the implementation of risk management policies and capital adequacy strategies?",
            "options": [
                {
                    "text": "Risk Management Committee of the Board (RMCB)",
                    "score": 10,
                    "feedback": "RMCB manages enterprise-wide risk strategies."
                },
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Nomination Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q18) In the context of vigilance, 'Concurrent Audit' helps banks by:",
            "options": [
                {
                    "text": "Identifying irregularities and compliance gaps in branch transactions in real-time",
                    "score": 10,
                    "feedback": "Concurrent audit is a parallel verification process to catch transaction gaps early."
                },
                {
                    "text": "Conducting annual board elections",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Formulating credit policies",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Advertising deposit schemes",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q19) The regulatory body that coordinates with IIBF to verify bank compliance certifications is:",
            "options": [
                {
                    "text": "Securities and Exchange Board of India (SEBI)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "RBI is the primary commercial bank regulator in India."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q20) A bank officer who fails to verify customer identity under KYC norms exposes the bank to:",
            "options": [
                {
                    "text": "Market and liquidity risks",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Credit default risk of retail depositors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Compliance and legal risks under PMLA",
                    "score": 10,
                    "feedback": "Failing KYC violates AML/PMLA regulations, creating severe compliance risk."
                },
                {
                    "text": "Interest rate sensitivity risks",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q21) Under corporate governance norms, the Audit Committee of the Board (ACB) must consist of:",
            "options": [
                {
                    "text": "A majority of independent directors",
                    "score": 10,
                    "feedback": "To maintain independence, the ACB must be dominated by independent directors."
                },
                {
                    "text": "Executive directors only",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Representatives of trade unions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "RBI nominees exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q22) The document that defines the authorities, responsibilities, and reporting relationships of the compliance function in a bank is the:",
            "options": [
                {
                    "text": "Articles of Association",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Branch Operating Manual",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Compliance Charter / Compliance Policy",
                    "score": 10,
                    "feedback": "The compliance charter/policy establishes the function's mandate."
                },
                {
                    "text": "Annual Report",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q23) Which vigilance audit is performed retrospectively to examine senior executive credit decisions?",
            "options": [
                {
                    "text": "Vigilance Audit / Special Investigation",
                    "score": 10,
                    "feedback": "Vigilance audits investigate specific instances of administrative lapses or corruption."
                },
                {
                    "text": "Concurrent Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Compliance Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q24) Corporate governance failures in banks typically lead to:",
            "options": [
                {
                    "text": "Immediate merger with the central bank",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "An increase in stock valuations",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Regulatory penalties, reputational damage, and loss of depositor trust",
                    "score": 10,
                    "feedback": "Bad governance compromises banking integrity, triggering severe trust loss."
                },
                {
                    "text": "An automatic increase in credit limits",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[BRBL - Module D] (Q25) The compliance officer must possess which profile to qualify under RBI guidelines?",
            "options": [
                {
                    "text": "Degree in marketing management",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Highest customer loan sourcing record",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Good understanding of banking regulations, legal frameworks, and clean service record",
                    "score": 10,
                    "feedback": "Regulatory knowledge and high professional integrity are prerequisite for the CCO."
                },
                {
                    "text": "External IT auditing certification only",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        }
    ],
    "ELECTIVE": [
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q1) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q2) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q3) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q4) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q5) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q6) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q7) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q8) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q9) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q10) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q11) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q12) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q13) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q14) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q15) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q16) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q17) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q18) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q19) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q20) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q21) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q22) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q23) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q24) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                }
            ]
        },
        {
            "module": "Module A",
            "question": "[ELECTIVE - Module A] (Q25) In banking HRM, what is the primary focus of 'Organizational Behaviour' (OB)?",
            "options": [
                {
                    "text": "Filing compliance reports to RBI",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Calculating employee income tax structures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Designing branch network infrastructure",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Studying individual and group behavior to improve organizational effectiveness",
                    "score": 10,
                    "feedback": "OB focuses on human interaction and productivity in the corporate environment."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q1) According to Herzberg's Two-Factor theory, which of the following is classified as a Hygiene factor?",
            "options": [
                {
                    "text": "Work Interest",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Company Policy and Salary",
                    "score": 10,
                    "feedback": "Hygiene factors prevent dissatisfaction; motivators (growth, responsibility, recognition) drive satisfaction."
                },
                {
                    "text": "Recognition",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Responsibility",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q2) Under the Thomas-Kilmann conflict mode, high assertiveness and low cooperativeness represents:",
            "options": [
                {
                    "text": "Competing",
                    "score": 10,
                    "feedback": "Competing is assertive and uncooperative."
                },
                {
                    "text": "Accommodating",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Avoiding",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Collaborating",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q3) What is the primary role of a '360-degree performance appraisal' system?",
            "options": [
                {
                    "text": "Gathering performance feedback from supervisors, peers, subordinates, and self",
                    "score": 10,
                    "feedback": "360-degree appraisal gathers feedback from all angles."
                },
                {
                    "text": "Ranking employees on a bell-curve",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Auditing branch accounting books",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Conducting customer experience satisfaction audits",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q4) Which of the following describes McGregor's 'Theory Y' assumption?",
            "options": [
                {
                    "text": "Employees only work for financial rewards",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Employees are lazy, dislike work, and require close supervision",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Employees are self-motivated, creative, and seek responsibility",
                    "score": 10,
                    "feedback": "Theory Y assumes workers are naturally motivated."
                },
                {
                    "text": "Employees require military discipline",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q5) In organizational design, 'Span of Control' refers to:",
            "options": [
                {
                    "text": "The vertical hierarchy levels of the bank",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The number of subordinates reporting directly to a single manager",
                    "score": 10,
                    "feedback": "Span of control is the manager-to-subordinate ratio."
                },
                {
                    "text": "The credit approval limit of the manager",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The geographical spread of the branches",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q6) Which of the following is NOT one of Maslow's hierarchy of needs?",
            "options": [
                {
                    "text": "Social Needs",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Physiological Needs",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Hygiene Needs",
                    "score": 10,
                    "feedback": "Hygiene needs is from Herzberg, not Maslow."
                },
                {
                    "text": "Self-Actualization Needs",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q7) The process of teaching employees the skills and knowledge needed to perform their current job is:",
            "options": [
                {
                    "text": "Training",
                    "score": 10,
                    "feedback": "Training is job-specific and short-term; development is long-term career-oriented."
                },
                {
                    "text": "Development",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Education",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Appraisal",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q8) Which of the following is a primary objective of Job Evaluation?",
            "options": [
                {
                    "text": "Determining the relative worth of different jobs to set fair compensation",
                    "score": 10,
                    "feedback": "Job evaluation determines job value to establish wage structures."
                },
                {
                    "text": "Rating individual performance levels",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Creating employee hybrid schedules",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Screening prospective candidates",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q9) Under Vroom's Expectancy Theory, motivation is a product of:",
            "options": [
                {
                    "text": "Reward and Punishment",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Need for Achievement and Power",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Expectancy, Instrumentality, and Valence",
                    "score": 10,
                    "feedback": "Motivation = E * I * V."
                },
                {
                    "text": "Hygiene and Motivators",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q10) In communication, the process of converting a message into symbolic form is called:",
            "options": [
                {
                    "text": "Feedback",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Encoding",
                    "score": 10,
                    "feedback": "Encoding converts ideas into messages."
                },
                {
                    "text": "Decoding",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Transmission",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q11) Which leadership style involves the leader making all decisions without consulting subordinates?",
            "options": [
                {
                    "text": "Autocratic",
                    "score": 10,
                    "feedback": "Autocratic leaders make decisions unilaterally."
                },
                {
                    "text": "Democratic",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Transformational",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Laissez-faire",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q12) An organizational culture characterized by high flexibility and internal focus is called a:",
            "options": [
                {
                    "text": "Adhocracy Culture",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Market Culture",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Hierarchical Culture",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Clan Culture",
                    "score": 10,
                    "feedback": "Clan culture focuses on internal maintenance with flexibility, concern for people, and sensitivity."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q13) The psychological contract refers to:",
            "options": [
                {
                    "text": "The signed employment agreement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Unwritten mutual expectations between an employee and the organization",
                    "score": 10,
                    "feedback": "Psychological contracts are subjective, unwritten expectations."
                },
                {
                    "text": "The POSH guidelines document",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The collective bargaining agreement",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q14) Which of the following describes the 'Halo Effect' in performance appraisal?",
            "options": [
                {
                    "text": "Focusing only on recent events",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Comparing employees against each other",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rating all employees as average",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Allowing one outstanding trait to influence the overall evaluation of an individual",
                    "score": 10,
                    "feedback": "Halo effect is when one positive attribute skews the entire appraisal."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q15) The systematic process of identifying, measuring, and developing the performance of individuals and teams is:",
            "options": [
                {
                    "text": "Performance Management",
                    "score": 10,
                    "feedback": "Performance management is the comprehensive, ongoing process."
                },
                {
                    "text": "Performance Appraisal",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Human Resource Planning",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Job Design",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q16) Which of the following is a career development stage characterized by stabilizing and consolidating one's position?",
            "options": [
                {
                    "text": "Decline Stage",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Exploration Stage",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Establishment Stage",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Maintenance Stage",
                    "score": 10,
                    "feedback": "Maintenance is maintaining security and status in one's career."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q17) Under the Thomas-Kilmann conflict mode, high cooperativeness and low assertiveness represents:",
            "options": [
                {
                    "text": "Avoiding",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Accommodating",
                    "score": 10,
                    "feedback": "Accommodating prioritizes others' concerns over one's own."
                },
                {
                    "text": "Collaborating",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Competing",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q18) What is the primary focus of 'Human Resource Planning' (HRP)?",
            "options": [
                {
                    "text": "Conducting training sessions",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculating the bank's payroll tax liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Ensuring the right number and kind of people are available at the right time",
                    "score": 10,
                    "feedback": "HRP matches labor supply with demand."
                },
                {
                    "text": "Designing office seating arrangements",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q19) The degree to which an employee identifies with the organization and is committed to its goals is:",
            "options": [
                {
                    "text": "Job Involvement",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Job Satisfaction",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Employee Engagement",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Organizational Commitment",
                    "score": 10,
                    "feedback": "Organizational commitment represents the bond with the institution."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q20) Which of the following is a barrier to effective communication representing jargon or vocabulary differences?",
            "options": [
                {
                    "text": "Semantic Barrier",
                    "score": 10,
                    "feedback": "Semantic barriers arise from language and word meaning differences."
                },
                {
                    "text": "Organizational Barrier",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Psychological Barrier",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Physical Barrier",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q21) In training, what does 'On-the-job training' (OJT) involve?",
            "options": [
                {
                    "text": "Learning the job by performing it in the actual workplace under supervision",
                    "score": 10,
                    "feedback": "OJT takes place at the actual workstation."
                },
                {
                    "text": "Completing digital modules at home",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Attending external university lectures",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Participating in simulation roleplays",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q22) According to Alderfer's ERG theory, the three categories of core needs are:",
            "options": [
                {
                    "text": "Energy, Relations, and Work",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Equity, Reward, and Goals",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Esteem, Respect, and Governance",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Existence, Relatedness, and Growth",
                    "score": 10,
                    "feedback": "ERG stands for Existence, Relatedness, and Growth."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q23) The tendency of appraisers to rate all employees near the center of the scale is known as:",
            "options": [
                {
                    "text": "Central Tendency Error",
                    "score": 10,
                    "feedback": "Central tendency avoids high/low ratings, marking everyone average."
                },
                {
                    "text": "Leniency Error",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Severity Error",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Recency Error",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q24) Which of the following represents 'Knowledge Management' in banks?",
            "options": [
                {
                    "text": "Locking study materials in physical vaults",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Systematic capturing, storing, and sharing of organizational insights and information",
                    "score": 10,
                    "feedback": "Knowledge management treats institutional knowledge as an asset."
                },
                {
                    "text": "Restricting data access to the Board only",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Ensuring employee credentials verification",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module B",
            "question": "[ELECTIVE - Module B] (Q25) The form of learning where behavior is modified by its consequences (rewards/punishments) is:",
            "options": [
                {
                    "text": "Classical Conditioning",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Social Learning",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Operant Conditioning",
                    "score": 10,
                    "feedback": "Operant conditioning (Skinner) uses reinforcement to shape behavior."
                },
                {
                    "text": "Cognitive Learning",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q1) In working capital financing, the Net Working Capital (NWC) is calculated as:",
            "options": [
                {
                    "text": "Net Profit + Depreciation",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Current Assets - Current Liabilities",
                    "score": 10,
                    "feedback": "NWC represents short-term liquidity, Current Assets minus Current Liabilities."
                },
                {
                    "text": "Total Assets - Total Liabilities",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Long Term Funds - Fixed Assets",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q2) Under the Tandon Committee Method 1 of working capital limit, the borrower must contribute what percentage of the Working Capital Gap?",
            "options": [
                {
                    "text": "40%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "50%",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "15%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "25%",
                    "score": 10,
                    "feedback": "Method 1 requires a 25% borrower contribution from long-term sources."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q3) What is the primary indicator used to assess the debt-servicing capability of a borrower for a long-term project loan?",
            "options": [
                {
                    "text": "Debt Service Coverage Ratio (DSCR)",
                    "score": 10,
                    "feedback": "DSCR measures the cash available to pay debt interest and principal."
                },
                {
                    "text": "Current Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Debt-Equity Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Interest Coverage Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q4) A company has Current Assets of Rs. 345 lakh and Current Liabilities of Rs. 165 lakh. What is the Current Ratio?",
            "options": [
                {
                    "text": "0.50:1 and Rs. 0 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "2.09:1 and Rs. 345 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "1.00:1 and Rs. 165 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "2.09:1 and Rs. 180 lakh",
                    "score": 10,
                    "feedback": "Current Ratio = Current Assets / Current Liabilities."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q5) Under the Insolvency and Bankruptcy Code (IBC), what is the maximum time limit for completing the Corporate Insolvency Resolution Process (CIRP)?",
            "options": [
                {
                    "text": "365 days",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "270 days",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "180 days",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "330 days (including extensions and legal processes)",
                    "score": 10,
                    "feedback": "The outer limit under IBC including legal proceedings is 330 days."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q6) Which credit appraisal aspect assesses the borrower's market demand, competitive position, and industry growth prospects?",
            "options": [
                {
                    "text": "Management Appraisal",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Financial Appraisal",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Regulatory Appraisal",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Technical & Commercial Viability",
                    "score": 10,
                    "feedback": "Commercial viability evaluates market potential and demand forecasts."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q7) In credit analysis, what does a high Debt-to-Equity ratio indicate?",
            "options": [
                {
                    "text": "High leverage and higher financial risk for lenders",
                    "score": 10,
                    "feedback": "High debt-equity indicates substantial debt relative to equity, increasing financial risk."
                },
                {
                    "text": "Low interest expense liabilities",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Excellent short-term liquidity",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "High profitability and profit margin",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q8) What is the purpose of 'Credit Monitoring' in banks?",
            "options": [
                {
                    "text": "To ensure timely interest payments, track end-use of funds, and identify early warning signs of distress",
                    "score": 10,
                    "feedback": "Credit monitoring tracks loan health post-disbursement."
                },
                {
                    "text": "To hire external recovery agents",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "To appraisal new home loan files",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "To write off bad loans",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q9) Under the RBI framework, an asset is classified as non-performing (NPA) if interest or principal is overdue for more than:",
            "options": [
                {
                    "text": "120 days",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "60 days",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "90 days",
                    "score": 10,
                    "feedback": "The standard commercial bank overdue threshold for NPA is 90 days."
                },
                {
                    "text": "180 days",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q10) What does the 'DSCR' formula represent in loan appraisal?",
            "options": [
                {
                    "text": "(Net Profit + Depreciation + Interest) / (Interest + Principal Repayment)",
                    "score": 10,
                    "feedback": "DSCR is cash flow available for debt service divided by debt service requirements."
                },
                {
                    "text": "Current Assets / Current Liabilities",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Total Debt / Shareholders Equity",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Operating Profit / Interest Expense",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q11) The contribution of the Tandon Committee Method 2 requires the borrower to contribute 25% of:",
            "options": [
                {
                    "text": "Projected Sales Turnover",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Total Liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Working Capital Gap",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Total Current Assets",
                    "score": 10,
                    "feedback": "Method 2 requires the borrower to fund 25% of total current assets from long-term sources."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q12) Which of the following is an early warning signal of potential default in a corporate borrower?",
            "options": [
                {
                    "text": "Upgrading the company's accounting software",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "An increase in cash deposits at bank branches",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Frequent bouncing of cheques and delay in filing stock statements",
                    "score": 10,
                    "feedback": "Cheque bouncing indicates cash flow distress and is a key early warning sign."
                },
                {
                    "text": "An upgrade in credit rating by an external agency",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q13) The ratio that measures the capability of the firm to meet its interest commitments out of operating profits is:",
            "options": [
                {
                    "text": "Current Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Debt Service Coverage Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Interest Coverage Ratio",
                    "score": 10,
                    "feedback": "Interest Coverage = EBIT / Interest Expense."
                },
                {
                    "text": "Asset Turnover Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q14) In project finance, 'Sensitivity Analysis' is used to:",
            "options": [
                {
                    "text": "Establish the credit rating grade",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Calculate the exact current ratio of the firm",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Test how project viability changes with shifts in key variables like cost or sales price",
                    "score": 10,
                    "feedback": "Sensitivity analysis measures risk impact from variable shifts."
                },
                {
                    "text": "Audit the compliance processes of the borrower",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q15) A loan for which the repayment period exceeds 3 to 7 years is classified as a:",
            "options": [
                {
                    "text": "Term Loan",
                    "score": 10,
                    "feedback": "Term loans finance capital expenditures and have long-term tenors."
                },
                {
                    "text": "Cash Credit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Working Capital Demand Loan",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Overdraft",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q16) Under the IBC, the committee of creditors (CoC) must approve a resolution plan by a vote of:",
            "options": [
                {
                    "text": "100% of voting share",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "50% or more of voting share",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "66% or more of voting share",
                    "score": 10,
                    "feedback": "IBC requires a 66% majority vote of the CoC for approving key decisions."
                },
                {
                    "text": "75% or more of voting share",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q17) Which ratio is a strict measure of immediate liquidity, excluding inventory from current assets?",
            "options": [
                {
                    "text": "Solvency Ratio",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Inventory Turnover Ratio",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Current Ratio",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Quick Ratio / Acid Test Ratio",
                    "score": 10,
                    "feedback": "Quick Ratio = (Current Assets - Inventory) / Current Liabilities."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q18) What does a Debt Service Coverage Ratio (DSCR) of less than 1.0 indicate?",
            "options": [
                {
                    "text": "The interest coverage is excellent",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The borrower's cash flow is insufficient to cover debt service obligations",
                    "score": 10,
                    "feedback": "DSCR < 1.0 means net operating income doesn't cover interest and principal."
                },
                {
                    "text": "The borrower has surplus cash flow for expansion",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The company has zero debt liabilities",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q19) Which working capital assessment method is suitable for small borrowers up to a limit of Rs. 5 Crore, based on projected turnover?",
            "options": [
                {
                    "text": "MPBF Method 2",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Tandon Committee Method 1",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Nayak Committee Method (Turnover Method)",
                    "score": 10,
                    "feedback": "Nayak Committee recommends 20% of projected turnover as bank finance for small businesses."
                },
                {
                    "text": "Cash Budget Method",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q20) What represents 'End-use verification' in bank credit audits?",
            "options": [
                {
                    "text": "Auditing branch officer salaries",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Updating the customer's KYC details",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Closing the customer's savings account",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Verifying that the disbursed loan funds were utilized strictly for the sanctioned purpose",
                    "score": 10,
                    "feedback": "End-use verification prevents diversion of funds."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q21) Which document contains details of the credit terms, covenants, repayment schedule, and interest rates agreed between bank and borrower?",
            "options": [
                {
                    "text": "Balance Sheet",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Credit Report",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Stock Statement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Sanction Letter / Loan Agreement",
                    "score": 10,
                    "feedback": "The loan agreement binds both parties to the sanctioned credit terms."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q22) A corporate borrower has Current Assets of Rs. 500 lakh and Current Liabilities of Rs. 250 lakh. What is the Net Working Capital?",
            "options": [
                {
                    "text": "Rs. 500 lakh",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Rs. 750 lakh",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Rs. 0 lakh",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Rs. 250 lakh",
                    "score": 10,
                    "feedback": "NWC = CA - CL = 500 - 250 = 250 lakh."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q23) Which collateral security type involves the bank taking constructive possession of moving goods/stocks while ownership remains with the borrower?",
            "options": [
                {
                    "text": "Lien",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Mortgage",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Pledge",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Hypothecation",
                    "score": 10,
                    "feedback": "Hypothecation gives charge over moving assets where possession stays with the borrower."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q24) The mechanism of restructuring corporate debts outside legal insolvency courts by mutual agreement of lenders is:",
            "options": [
                {
                    "text": "Corporate Insolvency Resolution Process",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "SARFAESI Enforcement",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Prudential Framework for Resolution of Stressed Assets (RBI)",
                    "score": 10,
                    "feedback": "The RBI Prudential Framework outlines out-of-court restructuring mechanisms."
                },
                {
                    "text": "Bankruptcy Proceedings",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module C",
            "question": "[ELECTIVE - Module C] (Q25) What is the provisioning rate for a doubtful asset in the D1 category (doubtful up to 1 year) for the secured portion?",
            "options": [
                {
                    "text": "25%",
                    "score": 10,
                    "feedback": "Secured doubtful provisioning rates: D1 (up to 1 yr) is 25%, D2 (1-3 yrs) is 40%, D3 (over 3 yrs) is 100%."
                },
                {
                    "text": "15%",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "40%",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "100%",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q1) The responsibility for establishing a compliance culture and policy in commercial banks lies with:",
            "options": [
                {
                    "text": "The Chief Compliance Officer",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The Board of Directors",
                    "score": 10,
                    "feedback": "The Board of Directors approves the compliance policy and oversees implementation."
                },
                {
                    "text": "The Head of Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The Managing Director exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q2) In corporate governance, what does the 'Three Lines of Defense' model represent in risk management?",
            "options": [
                {
                    "text": "Business Operations (1st), Risk & Compliance (2nd), and Internal Audit (3rd)",
                    "score": 10,
                    "feedback": "First line owns risk, second line oversees, third line provides independent assurance."
                },
                {
                    "text": "Credit, Market, and Operational Risk teams",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Front Office, Mid Office, and Back Office",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "RBI, Board of Directors, and General Public",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q3) Whistleblower policies in banks are designed to:",
            "options": [
                {
                    "text": "Automate branch customer queues",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Protect employees who report illegal or unethical behavior from retaliation",
                    "score": 10,
                    "feedback": "Whistleblower frameworks ensure safe reporting channels for employees."
                },
                {
                    "text": "Monitor customer ATM card transactions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Publish bank interest rates in newspapers",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q4) The compliance audit function provides independent assurance on compliance to:",
            "options": [
                {
                    "text": "The Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "Compliance audit reports directly to the Audit Committee of the Board."
                },
                {
                    "text": "The Managing Director & CEO",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The branch managers",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The Chief Compliance Officer",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q5) Under RBI corporate governance rules, what is the maximum age limit for a non-executive director on the board of a bank?",
            "options": [
                {
                    "text": "80 years",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "65 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "70 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "75 years",
                    "score": 10,
                    "feedback": "RBI guidelines cap the age of non-executive bank directors at 75 years."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q6) Which of the following is a key component of a bank's GRC system?",
            "options": [
                {
                    "text": "Risk identification, compliance monitoring, and governance reporting",
                    "score": 10,
                    "feedback": "GRC integrates governance, risk, and regulatory compliance."
                },
                {
                    "text": "Online customer advertising",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Branch counter cash transactions",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Human resource recruitment profiles",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q7) The Chief Compliance Officer (CCO) in commercial banks must be appointed for a minimum tenure of:",
            "options": [
                {
                    "text": "3 years",
                    "score": 10,
                    "feedback": "RBI guidelines specify a minimum tenure of 3 years for the CCO to ensure continuity and independence."
                },
                {
                    "text": "5 years",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "2 years",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "1 year",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q8) Which committee is responsible for reviewing and resolving issues related to employee grievances and corporate ethics at the board level?",
            "options": [
                {
                    "text": "Credit Sanctioning Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Risk Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Nomination and Remuneration Committee / Board Ethics Committee",
                    "score": 10,
                    "feedback": "Ethics and board composition fall under Nomination & Remuneration/Ethics Committee."
                },
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q9) In public sector banks, who conducts investigation into allegations of corruption against senior officials?",
            "options": [
                {
                    "text": "Central Vigilance Commission (CVC) / Central Bureau of Investigation (CBI)",
                    "score": 10,
                    "feedback": "CVC and CBI handle vigilance and corruption checks for senior officers."
                },
                {
                    "text": "Vigilance Officer of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "RBI Supervision Department",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Indian Banks Association",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q10) What represents 'Compliance Risk' in commercial banking?",
            "options": [
                {
                    "text": "The risk of borrower default",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "The risk of capital inadequacy in treasury trading",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The risk of staff turnover",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The risk of legal or regulatory sanctions, financial loss, or reputation damage due to failure to comply with laws",
                    "score": 10,
                    "feedback": "Compliance risk is the consequence of failing to adhere to regulatory mandates."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q11) Which report must banks submit periodically to the RBI to confirm compliance with regulatory guidelines?",
            "options": [
                {
                    "text": "Credit Bureau Ledger",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Stock Statement",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Compliance Certificate / Compliance Returns",
                    "score": 10,
                    "feedback": "Banks submit compliance certificates confirming adherence to RBI guidelines."
                },
                {
                    "text": "Annual General Report",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q12) The independent evaluation of a bank's compliance with laws, regulations, and internal codes is called:",
            "options": [
                {
                    "text": "Concurrent Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Vigilance Inspection",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Compliance Audit",
                    "score": 10,
                    "feedback": "Compliance audit focuses on regulatory and legislative conformity."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q13) Under RBI guidelines, the CCO's performance is reviewed annually by:",
            "options": [
                {
                    "text": "External regulatory auditors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "The Board of Directors / Audit Committee of the Board (ACB)",
                    "score": 10,
                    "feedback": "The ACB or Board reviews the CCO to preserve reporting independence."
                },
                {
                    "text": "The Chief Financial Officer",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "The MD & CEO exclusively",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q14) The system of rules, practices, and processes by which a bank is directed and controlled is:",
            "options": [
                {
                    "text": "Corporate Governance",
                    "score": 10,
                    "feedback": "Corporate governance balances the interests of shareholders, management, customers, and regulators."
                },
                {
                    "text": "Risk Management",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Vigilance Control",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Compliance Auditing",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q15) Whistleblower reports in commercial banks must be submitted to the:",
            "options": [
                {
                    "text": "Designated Whistleblowing Officer / Chairman of the Audit Committee",
                    "score": 10,
                    "feedback": "Whistleblowing channels direct reports to CCO, CVO, or Chairman of Audit Committee."
                },
                {
                    "text": "General Public via press releases",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Vigilance inspector of another bank",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Branch Manager",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q16) The compliance function in banks is categorized as a:",
            "options": [
                {
                    "text": "Operational customer service function",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Control function",
                    "score": 10,
                    "feedback": "Compliance is a core internal control function."
                },
                {
                    "text": "Revenue-generating function",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Marketing function",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q17) Which board committee oversees the implementation of risk management policies and capital adequacy strategies?",
            "options": [
                {
                    "text": "Risk Management Committee of the Board (RMCB)",
                    "score": 10,
                    "feedback": "RMCB manages enterprise-wide risk strategies."
                },
                {
                    "text": "Nomination Committee",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Audit Committee of the Board",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Management Committee",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q18) In the context of vigilance, 'Concurrent Audit' helps banks by:",
            "options": [
                {
                    "text": "Identifying irregularities and compliance gaps in branch transactions in real-time",
                    "score": 10,
                    "feedback": "Concurrent audit is a parallel verification process to catch transaction gaps early."
                },
                {
                    "text": "Conducting annual board elections",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Advertising deposit schemes",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Formulating credit policies",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q19) The regulatory body that coordinates with IIBF to verify bank compliance certifications is:",
            "options": [
                {
                    "text": "Reserve Bank of India (RBI)",
                    "score": 10,
                    "feedback": "RBI is the primary commercial bank regulator in India."
                },
                {
                    "text": "Ministry of Finance",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Securities and Exchange Board of India (SEBI)",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Indian Banks Association (IBA)",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q20) A bank officer who fails to verify customer identity under KYC norms exposes the bank to:",
            "options": [
                {
                    "text": "Compliance and legal risks under PMLA",
                    "score": 10,
                    "feedback": "Failing KYC violates AML/PMLA regulations, creating severe compliance risk."
                },
                {
                    "text": "Market and liquidity risks",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Credit default risk of retail depositors",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Interest rate sensitivity risks",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q21) Under corporate governance norms, the Audit Committee of the Board (ACB) must consist of:",
            "options": [
                {
                    "text": "RBI nominees exclusively",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Executive directors only",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "A majority of independent directors",
                    "score": 10,
                    "feedback": "To maintain independence, the ACB must be dominated by independent directors."
                },
                {
                    "text": "Representatives of trade unions",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q22) The document that defines the authorities, responsibilities, and reporting relationships of the compliance function in a bank is the:",
            "options": [
                {
                    "text": "Compliance Charter / Compliance Policy",
                    "score": 10,
                    "feedback": "The compliance charter/policy establishes the function's mandate."
                },
                {
                    "text": "Articles of Association",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Branch Operating Manual",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Annual Report",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q23) Which vigilance audit is performed retrospectively to examine senior executive credit decisions?",
            "options": [
                {
                    "text": "Compliance Audit",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "Vigilance Audit / Special Investigation",
                    "score": 10,
                    "feedback": "Vigilance audits investigate specific instances of administrative lapses or corruption."
                },
                {
                    "text": "Concurrent Audit",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Internal Financial Audit",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q24) Corporate governance failures in banks typically lead to:",
            "options": [
                {
                    "text": "An automatic increase in credit limits",
                    "score": 0,
                    "feedback": "Incorrect."
                },
                {
                    "text": "An increase in stock valuations",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "Regulatory penalties, reputational damage, and loss of depositor trust",
                    "score": 10,
                    "feedback": "Bad governance compromises banking integrity, triggering severe trust loss."
                },
                {
                    "text": "Immediate merger with the central bank",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                }
            ]
        },
        {
            "module": "Module D",
            "question": "[ELECTIVE - Module D] (Q25) The compliance officer must possess which profile to qualify under RBI guidelines?",
            "options": [
                {
                    "text": "Good understanding of banking regulations, legal frameworks, and clean service record",
                    "score": 10,
                    "feedback": "Regulatory knowledge and high professional integrity are prerequisite for the CCO."
                },
                {
                    "text": "Highest customer loan sourcing record",
                    "score": 2,
                    "feedback": "Incorrect. Please review structural formulas."
                },
                {
                    "text": "External IT auditing certification only",
                    "score": 0,
                    "feedback": "Incorrect. This choice represents a conceptual misinterpretation."
                },
                {
                    "text": "Degree in marketing management",
                    "score": 0,
                    "feedback": "Incorrect."
                }
            ]
        }
    ]
};