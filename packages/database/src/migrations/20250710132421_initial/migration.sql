BEGIN TRY

BEGIN TRAN;

-- CreateTable
CREATE TABLE [dbo].[Case] (
    [id] UNIQUEIDENTIFIER NOT NULL,
    [reference] NVARCHAR(1000) NOT NULL,
    [createdAt] DATETIME2 NOT NULL CONSTRAINT [Case_createdAt_df] DEFAULT CURRENT_TIMESTAMP,
    [updatedAt] DATETIME2 NOT NULL,
    [receivedOn] DATETIME2 NOT NULL,
    [procedureId] NVARCHAR(1000),
    [stageId] NVARCHAR(1000),
    CONSTRAINT [Case_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [Case_reference_key] UNIQUE NONCLUSTERED ([reference])
);

-- CreateTable
CREATE TABLE [dbo].[RightsOfWayCase] (
    [id] UNIQUEIDENTIFIER NOT NULL,
    [caseId] UNIQUEIDENTIFIER NOT NULL,
    [act] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [RightsOfWayCase_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [RightsOfWayCase_caseId_key] UNIQUE NONCLUSTERED ([caseId])
);

-- CreateTable
CREATE TABLE [dbo].[CommonLandCase] (
    [id] UNIQUEIDENTIFIER NOT NULL,
    [caseId] UNIQUEIDENTIFIER NOT NULL,
    [applicant] NVARCHAR(1000) NOT NULL,
    [landParcel] NVARCHAR(1000) NOT NULL,
    [status] NVARCHAR(1000) NOT NULL,
    [submissionDate] DATETIME2 NOT NULL,
    [hearingDate] DATETIME2,
    [notes] NVARCHAR(1000),
    CONSTRAINT [CommonLandCase_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [CommonLandCase_caseId_key] UNIQUE NONCLUSTERED ([caseId])
);

-- CreateTable
CREATE TABLE [dbo].[CoastalAccessCase] (
    [id] UNIQUEIDENTIFIER NOT NULL,
    [caseId] UNIQUEIDENTIFIER NOT NULL,
    [applicant] NVARCHAR(1000) NOT NULL,
    [coastlineSection] NVARCHAR(1000) NOT NULL,
    [status] NVARCHAR(1000) NOT NULL,
    [submissionDate] DATETIME2 NOT NULL,
    [inspectionDate] DATETIME2,
    [summary] NVARCHAR(1000),
    CONSTRAINT [CoastalAccessCase_pkey] PRIMARY KEY CLUSTERED ([id]),
    CONSTRAINT [CoastalAccessCase_caseId_key] UNIQUE NONCLUSTERED ([caseId])
);

-- CreateTable
CREATE TABLE [dbo].[Procedure] (
    [id] NVARCHAR(1000) NOT NULL,
    [displayName] NVARCHAR(1000),
    CONSTRAINT [Procedure_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- CreateTable
CREATE TABLE [dbo].[Stage] (
    [id] NVARCHAR(1000) NOT NULL,
    [displayName] NVARCHAR(1000),
    CONSTRAINT [Stage_pkey] PRIMARY KEY CLUSTERED ([id])
);

-- AddForeignKey
ALTER TABLE [dbo].[Case] ADD CONSTRAINT [Case_procedureId_fkey] FOREIGN KEY ([procedureId]) REFERENCES [dbo].[Procedure]([id]) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[Case] ADD CONSTRAINT [Case_stageId_fkey] FOREIGN KEY ([stageId]) REFERENCES [dbo].[Stage]([id]) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[RightsOfWayCase] ADD CONSTRAINT [RightsOfWayCase_caseId_fkey] FOREIGN KEY ([caseId]) REFERENCES [dbo].[Case]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[CommonLandCase] ADD CONSTRAINT [CommonLandCase_caseId_fkey] FOREIGN KEY ([caseId]) REFERENCES [dbo].[Case]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE [dbo].[CoastalAccessCase] ADD CONSTRAINT [CoastalAccessCase_caseId_fkey] FOREIGN KEY ([caseId]) REFERENCES [dbo].[Case]([id]) ON DELETE NO ACTION ON UPDATE CASCADE;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH
