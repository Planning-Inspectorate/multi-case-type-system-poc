/*
  Warnings:

  - You are about to drop the column `applicant` on the `CoastalAccessCase` table. All the data in the column will be lost.
  - You are about to drop the column `coastlineSection` on the `CoastalAccessCase` table. All the data in the column will be lost.
  - You are about to drop the column `inspectionDate` on the `CoastalAccessCase` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `CoastalAccessCase` table. All the data in the column will be lost.
  - You are about to drop the column `submissionDate` on the `CoastalAccessCase` table. All the data in the column will be lost.
  - You are about to drop the column `summary` on the `CoastalAccessCase` table. All the data in the column will be lost.
  - You are about to drop the column `applicant` on the `CommonLandCase` table. All the data in the column will be lost.
  - You are about to drop the column `hearingDate` on the `CommonLandCase` table. All the data in the column will be lost.
  - You are about to drop the column `landParcel` on the `CommonLandCase` table. All the data in the column will be lost.
  - You are about to drop the column `notes` on the `CommonLandCase` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `CommonLandCase` table. All the data in the column will be lost.
  - You are about to drop the column `submissionDate` on the `CommonLandCase` table. All the data in the column will be lost.
  - You are about to drop the column `act` on the `RightsOfWayCase` table. All the data in the column will be lost.

*/
BEGIN TRY

BEGIN TRAN;

-- AlterTable
ALTER TABLE [dbo].[Case] ADD [act] NVARCHAR(1000),
[description] NVARCHAR(1000);

-- AlterTable
ALTER TABLE [dbo].[CoastalAccessCase] DROP COLUMN [applicant],
[coastlineSection],
[inspectionDate],
[status],
[submissionDate],
[summary];

-- AlterTable
ALTER TABLE [dbo].[CommonLandCase] DROP COLUMN [applicant],
[hearingDate],
[landParcel],
[notes],
[status],
[submissionDate];
ALTER TABLE [dbo].[CommonLandCase] ADD [commonLandNumber] NVARCHAR(1000),
[commonRightsExercised] BIT CONSTRAINT [CommonLandCase_commonRightsExercised_df] DEFAULT 0,
[landArea] DECIMAL(32,16),
[proposedWorks] NVARCHAR(1000),
[worksDuration] INT,
[worksDurationTypeId] NVARCHAR(1000),
[worksDurationUnitId] NVARCHAR(1000);

-- AlterTable
ALTER TABLE [dbo].[RightsOfWayCase] DROP COLUMN [act];

-- CreateTable
CREATE TABLE [dbo].[WorksDurationType] (
    [id] NVARCHAR(1000) NOT NULL,
    [displayName] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [WorksDurationType_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[WorksDurationUnit] (
    [id] NVARCHAR(1000) NOT NULL,
    [displayName] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [WorksDurationUnit_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- AddForeignKey
ALTER TABLE [dbo].[CommonLandCase] ADD CONSTRAINT [CommonLandCase_worksDurationTypeId_fkey] FOREIGN KEY ([worksDurationTypeId]) REFERENCES [dbo].[WorksDurationType]([id]) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[CommonLandCase] ADD CONSTRAINT [CommonLandCase_worksDurationUnitId_fkey] FOREIGN KEY ([worksDurationUnitId]) REFERENCES [dbo].[WorksDurationUnit]([id]) ON DELETE SET NULL ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
