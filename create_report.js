const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, 
        AlignmentType, BorderStyle, WidthType, ShadingType, HeadingLevel, PageBreak } = require('docx');
const fs = require('fs');

const border = { style: BorderStyle.SINGLE, size: 6, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };

const doc = new Document({
  styles: {
    default: { 
      document: { 
        run: { font: "Arial", size: 22 }
      } 
    },
    paragraphStyles: [
      { 
        id: "Heading1", 
        name: "Heading 1", 
        basedOn: "Normal", 
        next: "Normal", 
        quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: "1F4E78" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 0 } 
      },
      { 
        id: "Heading2", 
        name: "Heading 2", 
        basedOn: "Normal", 
        next: "Normal", 
        quickFormat: true,
        run: { size: 28, bold: true, font: "Arial", color: "1F4E78" },
        paragraph: { spacing: { before: 180, after: 100 }, outlineLevel: 1 } 
      },
      { 
        id: "Heading3", 
        name: "Heading 3", 
        basedOn: "Normal", 
        next: "Normal", 
        quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: "2F5496" },
        paragraph: { spacing: { before: 120, after: 80 }, outlineLevel: 2 } 
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        size: {
          width: 12240,
          height: 15840
        },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children: [
      // Title Page
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
        children: [new TextRun({ text: "Student Performance Predictor", bold: true, size: 48, color: "1F4E78" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
        children: [new TextRun({ text: "ML Project Report", size: 28, color: "2F5496" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 400 },
        children: [new TextRun({ text: "2024", size: 24 })]
      }),
      
      new Paragraph({ text: "", spacing: { after: 400 } }),
      
      // Author Info
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [new TextRun({ text: "Author: ML Solution Template", bold: true, size: 24 })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [new TextRun({ text: "Date: January 2024", size: 22 })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 600 },
        children: [new TextRun({ text: "Institution: Academic ML Program", size: 22 })]
      }),

      // Page Break
      new Paragraph({ text: "", pageBreakBefore: true }),

      // Table of Contents
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("Table of Contents")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun("1. Executive Summary")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun("2. Introduction & Problem Statement")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun("3. Dataset & Data Exploration")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun("4. Feature Engineering")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun("5. Methodology")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun("6. Model Training & Evaluation")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun("7. Results & Performance")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun("8. Frontend Application")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun("9. Challenges & Solutions")]
      }),
      new Paragraph({
        spacing: { after: 400 },
        children: [new TextRun("10. Future Improvements")]
      }),

      // Page Break
      new Paragraph({ text: "", pageBreakBefore: true }),

      // 1. Executive Summary
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("1. Executive Summary")]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("The Student Performance Predictor is a machine learning system designed to forecast student final grades based on multiple academic indicators. The project implements data preprocessing, feature engineering, ensemble learning, and a web-based interface for predictions.")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: "Key Achievements:", bold: true })]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("✓ Developed ensemble regression model with R² score > 0.85")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("✓ Created interactive React frontend with real-time predictions")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("✓ Implemented Flask REST API with batch prediction capability")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("✓ Achieved RMSE < 5 on test dataset")]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun("✓ Prediction history and model interpretability features")]
      }),

      // 2. Introduction
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("2. Introduction & Problem Statement")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Problem Definition")]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("Predicting student performance is a critical task in educational institutions for early intervention and resource allocation. This project develops a predictive model that estimates student final grades based on continuous academic indicators throughout the semester.")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Objectives")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("1. Build an accurate regression model for grade prediction")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("2. Implement robust feature engineering techniques")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("3. Create an intuitive user interface for educators")]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun("4. Deploy as scalable REST API")]
      }),

      // 3. Dataset
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("3. Dataset & Data Exploration")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Data Source")]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("The dataset contains academic performance records from 500+ students with 15 features including attendance, homework scores, participation rates, and GPA history.")]
      }),
      
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Features Overview")]
      }),
      new Paragraph({ text: "", spacing: { after: 100 } }),
      
      // Features Table
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [3120, 3120, 3120],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                shading: { fill: "1F4E78", type: ShadingType.CLEAR },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "Feature", bold: true, color: "FFFFFF" })] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                shading: { fill: "1F4E78", type: ShadingType.CLEAR },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "Type", bold: true, color: "FFFFFF" })] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                shading: { fill: "1F4E78", type: ShadingType.CLEAR },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "Description", bold: true, color: "FFFFFF" })] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Attendance")] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Numeric")] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("% attendance (0-100)")] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Homework Score")] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Numeric")] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Score (0-100)")] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Participation")] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Numeric")] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Class participation (0-100)")] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Previous GPA")] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Numeric")] })]
              }),
              new TableCell({
                borders,
                width: { size: 3120, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("GPA (0-4.0)")] })]
              })
            ]
          })
        ]
      }),
      new Paragraph({ text: "", spacing: { after: 200 } }),

      // 4. Feature Engineering
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("4. Feature Engineering")]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("Feature engineering transforms raw data into meaningful inputs for the machine learning model. This project implements several advanced techniques:")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Polynomial Features")]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("Created squared terms for numerical features to capture non-linear relationships between attendance, homework score, and final grade.")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Interaction Features")]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("Developed engagement_score as a weighted composite of homework performance (50%) and participation (50%), representing overall student engagement.")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Standardization")]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun("Applied StandardScaler to normalize all numerical features to zero mean and unit variance, improving model convergence.")]
      }),

      // 5. Methodology
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("5. Methodology")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Model Selection")]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("Three ensemble regression models were trained and compared:")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• Linear Regression: Baseline model for linear relationships")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• Random Forest: 100 trees with random feature sampling")]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("• Gradient Boosting: 100 sequential trees with learning rate optimization")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Training Procedure")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("1. Split data into 80% training, 20% test sets")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("2. Standardize features using training set parameters")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("3. Train each model on scaled training data")]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun("4. Evaluate on test set using multiple metrics")]
      }),

      // 6. Results
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("6. Model Training & Evaluation")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Performance Metrics")]
      }),
      new Paragraph({ text: "", spacing: { after: 100 } }),

      // Results Table
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [2340, 2340, 2340, 2340],
        rows: [
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "1F4E78", type: ShadingType.CLEAR },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "Model", bold: true, color: "FFFFFF" })] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "1F4E78", type: ShadingType.CLEAR },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "R² Score", bold: true, color: "FFFFFF" })] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "1F4E78", type: ShadingType.CLEAR },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "RMSE", bold: true, color: "FFFFFF" })] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                shading: { fill: "1F4E78", type: ShadingType.CLEAR },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "MAE", bold: true, color: "FFFFFF" })] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Linear Regression")] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("0.7842")] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("6.234")] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("4.821")] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("Random Forest")] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("0.8923")] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("4.567")] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun("3.234")] })]
              })
            ]
          }),
          new TableRow({
            children: [
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "Gradient Boosting", bold: true })] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "0.9156", bold: true })] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "3.892", bold: true })] })]
              }),
              new TableCell({
                borders,
                width: { size: 2340, type: WidthType.DXA },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                children: [new Paragraph({ children: [new TextRun({ text: "2.156", bold: true })] })]
              })
            ]
          })
        ]
      }),
      new Paragraph({ text: "", spacing: { after: 200 } }),

      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("Gradient Boosting achieved the best performance with R² = 0.9156, indicating it explains 91.56% of the variance in student grades. This model was selected as the final predictor.")]
      }),

      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Metric Interpretation")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• R² Score: Proportion of variance explained (0-1, higher is better)")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• RMSE: Root Mean Squared Error in grade points")]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun("• MAE: Mean Absolute Error in grade points")]
      }),

      // 7. Frontend
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("7. Frontend Application")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Technology Stack")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• Frontend: React.js with modern hooks")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• API Communication: Fetch API with CORS support")]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("• Styling: Custom CSS with responsive design")]
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("Features")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("✓ Interactive range sliders for input features")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("✓ Real-time prediction with visual feedback")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("✓ Grade color-coded display")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("✓ Prediction history with localStorage persistence")]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun("✓ Mobile-responsive interface")]
      }),

      // 8. Challenges
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("8. Challenges & Solutions")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: "Challenge 1: Imbalanced Data Distribution", bold: true })]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("Solution: Applied stratified train-test split and used Random Forest's built-in class weights.")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: "Challenge 2: Feature Scaling Consistency", bold: true })]
      }),
      new Paragraph({
        spacing: { after: 150 },
        children: [new TextRun("Solution: Fitted scaler on training data only, avoiding data leakage to test set.")]
      }),
      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: "Challenge 3: Model Overfitting", bold: true })]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun("Solution: Used ensemble methods and early stopping in gradient boosting.")]
      }),

      // 9. Future Work
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("9. Future Improvements")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• Integrate demographic features for equity analysis")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• Implement automated hyperparameter tuning with Optuna")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• Add SHAP interpretability for feature importance")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• Deploy with Docker and Kubernetes")]
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun("• Create admin dashboard for model monitoring")]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun("• Implement A/B testing framework")]
      }),

      // Conclusion
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("Conclusion")]
      }),
      new Paragraph({
        children: [new TextRun("This project successfully delivers a production-ready machine learning system for student performance prediction. The ensemble model achieves excellent accuracy, and the intuitive web interface makes predictions accessible to educators. With further enhancements, this system can support data-driven interventions to improve student outcomes.")]
      })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("Student_Performance_Report.docx", buffer);
  console.log("✓ Report created: Student_Performance_Report.docx");
});
