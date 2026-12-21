import { ResponseContext, RequestContext, HttpFile, HttpInfo } from '../http/http';
import { Configuration, ConfigurationOptions } from '../configuration'
import type { Middleware } from '../middleware';

import { AIExtractionNotStartedResponse } from '../models/AIExtractionNotStartedResponse';
import { AIExtractionPendingResponse } from '../models/AIExtractionPendingResponse';
import { AIMetadataAcceptanceStatusEnum } from '../models/AIMetadataAcceptanceStatusEnum';
import { AIMetadataField } from '../models/AIMetadataField';
import { AIMetadataFieldTypeEnum } from '../models/AIMetadataFieldTypeEnum';
import { AIMetadataResponse } from '../models/AIMetadataResponse';
import { AIMetadataValue } from '../models/AIMetadataValue';
import { ActorBase } from '../models/ActorBase';
import { ApiError } from '../models/ApiError';
import { ApiErrorDetail } from '../models/ApiErrorDetail';
import { ApiKeyCreateRequest } from '../models/ApiKeyCreateRequest';
import { ApiKeyCreateResponse } from '../models/ApiKeyCreateResponse';
import { ApiKeyTypeEnum } from '../models/ApiKeyTypeEnum';
import { ApiLogDetailsResponse } from '../models/ApiLogDetailsResponse';
import { ApiLogEnvironmentTypeEnum } from '../models/ApiLogEnvironmentTypeEnum';
import { ApiLogListItem } from '../models/ApiLogListItem';
import { ApiLogListResponse } from '../models/ApiLogListResponse';
import { ApiLogMethodEnum } from '../models/ApiLogMethodEnum';
import { ApiLogStatusEnum } from '../models/ApiLogStatusEnum';
import { ApprovalWorkflowAssigneeByEmail } from '../models/ApprovalWorkflowAssigneeByEmail';
import { ApprovalWorkflowAssigneeByMembership } from '../models/ApprovalWorkflowAssigneeByMembership';
import { ApprovalWorkflowAssigneeDocumentSender } from '../models/ApprovalWorkflowAssigneeDocumentSender';
import { ApprovalWorkflowAssigneeRequest } from '../models/ApprovalWorkflowAssigneeRequest';
import { ApprovalWorkflowAssigneeResponse } from '../models/ApprovalWorkflowAssigneeResponse';
import { ApprovalWorkflowGroupRequest } from '../models/ApprovalWorkflowGroupRequest';
import { ApprovalWorkflowGroupResponse } from '../models/ApprovalWorkflowGroupResponse';
import { ApprovalWorkflowGroupTypeEnum } from '../models/ApprovalWorkflowGroupTypeEnum';
import { ApprovalWorkflowRequest } from '../models/ApprovalWorkflowRequest';
import { ApprovalWorkflowResponse } from '../models/ApprovalWorkflowResponse';
import { ApprovalWorkflowStepRequest } from '../models/ApprovalWorkflowStepRequest';
import { ApprovalWorkflowStepResponse } from '../models/ApprovalWorkflowStepResponse';
import { ApprovalWorkflowUser } from '../models/ApprovalWorkflowUser';
import { AssignedToRecipientDeliveryMethods } from '../models/AssignedToRecipientDeliveryMethods';
import { AuthenticationError } from '../models/AuthenticationError';
import { AutoReminders } from '../models/AutoReminders';
import { BatchAIMetadataRequest } from '../models/BatchAIMetadataRequest';
import { BatchAIMetadataResponse } from '../models/BatchAIMetadataResponse';
import { BatchAIMetadataResult } from '../models/BatchAIMetadataResult';
import { BatchAIMetadataResultAccessDenied } from '../models/BatchAIMetadataResultAccessDenied';
import { BatchAIMetadataResultBase } from '../models/BatchAIMetadataResultBase';
import { BatchAIMetadataResultExtractionFailed } from '../models/BatchAIMetadataResultExtractionFailed';
import { BatchAIMetadataResultExtractionNotStarted } from '../models/BatchAIMetadataResultExtractionNotStarted';
import { BatchAIMetadataResultExtractionPending } from '../models/BatchAIMetadataResultExtractionPending';
import { BatchAIMetadataResultInternalError } from '../models/BatchAIMetadataResultInternalError';
import { BatchAIMetadataResultItemStatusEnum } from '../models/BatchAIMetadataResultItemStatusEnum';
import { BatchAIMetadataResultNotFound } from '../models/BatchAIMetadataResultNotFound';
import { BatchAIMetadataResultOk } from '../models/BatchAIMetadataResultOk';
import { ConflictError } from '../models/ConflictError';
import { ContactCreateRequest } from '../models/ContactCreateRequest';
import { ContactDetailsResponse } from '../models/ContactDetailsResponse';
import { ContactListResponse } from '../models/ContactListResponse';
import { ContactUpdateRequest } from '../models/ContactUpdateRequest';
import { ContentLibraryItemCreateFromUrlRequest } from '../models/ContentLibraryItemCreateFromUrlRequest';
import { ContentLibraryItemCreateRequest } from '../models/ContentLibraryItemCreateRequest';
import { ContentLibraryItemListItem } from '../models/ContentLibraryItemListItem';
import { ContentLibraryItemListResponse } from '../models/ContentLibraryItemListResponse';
import { ContentLibraryItemResponse } from '../models/ContentLibraryItemResponse';
import { ContentLibraryItemResponseCreatedBy } from '../models/ContentLibraryItemResponseCreatedBy';
import { ContentLibraryResponse } from '../models/ContentLibraryResponse';
import { ContentPlaceholderRecipient } from '../models/ContentPlaceholderRecipient';
import { CreateDocumentActor } from '../models/CreateDocumentActor';
import { CreateDocumentRecipient } from '../models/CreateDocumentRecipient';
import { CreateDocumentRecipientGroup } from '../models/CreateDocumentRecipientGroup';
import { DocumentAppendCLIDataBlockMappingItem } from '../models/DocumentAppendCLIDataBlockMappingItem';
import { DocumentAppendCLIDataPage } from '../models/DocumentAppendCLIDataPage';
import { DocumentAppendCLIDataRequest } from '../models/DocumentAppendCLIDataRequest';
import { DocumentAppendCLIDataRequestCli } from '../models/DocumentAppendCLIDataRequestCli';
import { DocumentAppendCLIDataResponse } from '../models/DocumentAppendCLIDataResponse';
import { DocumentAppendCLIDataResponseBlockMapping } from '../models/DocumentAppendCLIDataResponseBlockMapping';
import { DocumentAppendCLIDataResponseCli } from '../models/DocumentAppendCLIDataResponseCli';
import { DocumentAttachmentMetadata } from '../models/DocumentAttachmentMetadata';
import { DocumentAttachmentRequest } from '../models/DocumentAttachmentRequest';
import { DocumentAttachmentResponse } from '../models/DocumentAttachmentResponse';
import { DocumentAttachmentResponseCreatedBy } from '../models/DocumentAttachmentResponseCreatedBy';
import { DocumentAttachmentTypeEnum } from '../models/DocumentAttachmentTypeEnum';
import { DocumentAuditTrailEntry } from '../models/DocumentAuditTrailEntry';
import { DocumentAuditTrailEntryUser } from '../models/DocumentAuditTrailEntryUser';
import { DocumentAuditTrailResponse } from '../models/DocumentAuditTrailResponse';
import { DocumentAutoReminderItem } from '../models/DocumentAutoReminderItem';
import { DocumentAutoRemindersRequestError } from '../models/DocumentAutoRemindersRequestError';
import { DocumentAutoRemindersResponse } from '../models/DocumentAutoRemindersResponse';
import { DocumentAutoRemindersUpdateRequest } from '../models/DocumentAutoRemindersUpdateRequest';
import { DocumentAutoRemindersUpdateResponse } from '../models/DocumentAutoRemindersUpdateResponse';
import { DocumentContentError } from '../models/DocumentContentError';
import { DocumentContentFormatEnum } from '../models/DocumentContentFormatEnum';
import { DocumentContentPlaceholder } from '../models/DocumentContentPlaceholder';
import { DocumentContentPlaceholderItem } from '../models/DocumentContentPlaceholderItem';
import { DocumentContentResponse } from '../models/DocumentContentResponse';
import { DocumentCreateByMarkdownRequest } from '../models/DocumentCreateByMarkdownRequest';
import { DocumentCreateByPdfRequest } from '../models/DocumentCreateByPdfRequest';
import { DocumentCreateByPdfUrlRequest } from '../models/DocumentCreateByPdfUrlRequest';
import { DocumentCreateByTemplateRequest } from '../models/DocumentCreateByTemplateRequest';
import { DocumentCreateByTemplateRequestFieldsValue } from '../models/DocumentCreateByTemplateRequestFieldsValue';
import { DocumentCreateByTemplateRequestFieldsValueValue } from '../models/DocumentCreateByTemplateRequestFieldsValueValue';
import { DocumentCreateByTemplateRequestOwner } from '../models/DocumentCreateByTemplateRequestOwner';
import { DocumentCreateLinkRequest } from '../models/DocumentCreateLinkRequest';
import { DocumentCreateLinkResponse } from '../models/DocumentCreateLinkResponse';
import { DocumentCreateRequest } from '../models/DocumentCreateRequest';
import { DocumentCreateResponse } from '../models/DocumentCreateResponse';
import { DocumentDeliveryMethodEnum } from '../models/DocumentDeliveryMethodEnum';
import { DocumentDetailsActor } from '../models/DocumentDetailsActor';
import { DocumentDetailsImage } from '../models/DocumentDetailsImage';
import { DocumentDetailsLinkedObject } from '../models/DocumentDetailsLinkedObject';
import { DocumentDetailsRecipient } from '../models/DocumentDetailsRecipient';
import { DocumentDetailsRecipientGroup } from '../models/DocumentDetailsRecipientGroup';
import { DocumentDetailsRecipientGroupMember } from '../models/DocumentDetailsRecipientGroupMember';
import { DocumentDetailsResponse } from '../models/DocumentDetailsResponse';
import { DocumentDetailsResponseApprovalExecution } from '../models/DocumentDetailsResponseApprovalExecution';
import { DocumentDetailsResponseCreatedBy } from '../models/DocumentDetailsResponseCreatedBy';
import { DocumentDetailsResponseGrandTotal } from '../models/DocumentDetailsResponseGrandTotal';
import { DocumentDetailsResponseSentBy } from '../models/DocumentDetailsResponseSentBy';
import { DocumentDetailsResponseTemplate } from '../models/DocumentDetailsResponseTemplate';
import { DocumentDetailsText } from '../models/DocumentDetailsText';
import { DocumentDocxExport } from '../models/DocumentDocxExport';
import { DocumentDocxExportStatusEnum } from '../models/DocumentDocxExportStatusEnum';
import { DocumentDownloadCertificateModeEnum } from '../models/DocumentDownloadCertificateModeEnum';
import { DocumentDownloadValidationError } from '../models/DocumentDownloadValidationError';
import { DocumentDownloadValidationErrorDetail } from '../models/DocumentDownloadValidationErrorDetail';
import { DocumentESignDisclosure } from '../models/DocumentESignDisclosure';
import { DocumentESignDisclosureResult } from '../models/DocumentESignDisclosureResult';
import { DocumentEditingSessionCreateResponse } from '../models/DocumentEditingSessionCreateResponse';
import { DocumentFieldAnchorPointEnum } from '../models/DocumentFieldAnchorPointEnum';
import { DocumentFieldAssignmentItem } from '../models/DocumentFieldAssignmentItem';
import { DocumentFieldOption } from '../models/DocumentFieldOption';
import { DocumentFieldOptionCreate } from '../models/DocumentFieldOptionCreate';
import { DocumentFieldOptionCreatePosition } from '../models/DocumentFieldOptionCreatePosition';
import { DocumentFieldOptionPosition } from '../models/DocumentFieldOptionPosition';
import { DocumentFieldPlacementEnum } from '../models/DocumentFieldPlacementEnum';
import { DocumentFieldSettings } from '../models/DocumentFieldSettings';
import { DocumentFieldSettingsCreate } from '../models/DocumentFieldSettingsCreate';
import { DocumentFieldTypeEnum } from '../models/DocumentFieldTypeEnum';
import { DocumentFieldsAssignmentUpdateRequest } from '../models/DocumentFieldsAssignmentUpdateRequest';
import { DocumentFieldsCreateRequest } from '../models/DocumentFieldsCreateRequest';
import { DocumentFieldsCreateResponse } from '../models/DocumentFieldsCreateResponse';
import { DocumentFieldsField } from '../models/DocumentFieldsField';
import { DocumentFieldsFieldAssignedTo } from '../models/DocumentFieldsFieldAssignedTo';
import { DocumentFieldsFieldCreate } from '../models/DocumentFieldsFieldCreate';
import { DocumentFieldsLayout } from '../models/DocumentFieldsLayout';
import { DocumentFieldsLayoutCreate } from '../models/DocumentFieldsLayoutCreate';
import { DocumentFieldsLayoutCreatePosition } from '../models/DocumentFieldsLayoutCreatePosition';
import { DocumentFieldsLayoutPosition } from '../models/DocumentFieldsLayoutPosition';
import { DocumentFieldsLayoutStyle } from '../models/DocumentFieldsLayoutStyle';
import { DocumentFieldsListResponse } from '../models/DocumentFieldsListResponse';
import { DocumentFieldsPlacementFilterEnum } from '../models/DocumentFieldsPlacementFilterEnum';
import { DocumentImageBlock } from '../models/DocumentImageBlock';
import { DocumentLanguageEnum } from '../models/DocumentLanguageEnum';
import { DocumentListItem } from '../models/DocumentListItem';
import { DocumentListResponse } from '../models/DocumentListResponse';
import { DocumentLockInfo } from '../models/DocumentLockInfo';
import { DocumentLockedResponse } from '../models/DocumentLockedResponse';
import { DocumentManualReminderItem } from '../models/DocumentManualReminderItem';
import { DocumentManualReminderItemEmailCustomization } from '../models/DocumentManualReminderItemEmailCustomization';
import { DocumentManualReminderResult } from '../models/DocumentManualReminderResult';
import { DocumentManualReminderResultEmail } from '../models/DocumentManualReminderResultEmail';
import { DocumentManualReminderResultEmailCustomization } from '../models/DocumentManualReminderResultEmailCustomization';
import { DocumentManualReminderResultSms } from '../models/DocumentManualReminderResultSms';
import { DocumentOrderingFieldsEnum } from '../models/DocumentOrderingFieldsEnum';
import { DocumentQESStatusEnum } from '../models/DocumentQESStatusEnum';
import { DocumentRecipientCreateRequest } from '../models/DocumentRecipientCreateRequest';
import { DocumentRecipientEditRequest } from '../models/DocumentRecipientEditRequest';
import { DocumentRecipientGroupEditMember } from '../models/DocumentRecipientGroupEditMember';
import { DocumentRecipientGroupEditRequest } from '../models/DocumentRecipientGroupEditRequest';
import { DocumentRecipientResponse } from '../models/DocumentRecipientResponse';
import { DocumentRecipientUpdateRequest } from '../models/DocumentRecipientUpdateRequest';
import { DocumentRevertToDraftResponse } from '../models/DocumentRevertToDraftResponse';
import { DocumentSearchAIError } from '../models/DocumentSearchAIError';
import { DocumentSearchAppliedFilter } from '../models/DocumentSearchAppliedFilter';
import { DocumentSearchClmMetadata } from '../models/DocumentSearchClmMetadata';
import { DocumentSearchDocumentType } from '../models/DocumentSearchDocumentType';
import { DocumentSearchEffectivePermissions } from '../models/DocumentSearchEffectivePermissions';
import { DocumentSearchExtraFields } from '../models/DocumentSearchExtraFields';
import { DocumentSearchGrandTotal } from '../models/DocumentSearchGrandTotal';
import { DocumentSearchParentTemplate } from '../models/DocumentSearchParentTemplate';
import { DocumentSearchPathEntry } from '../models/DocumentSearchPathEntry';
import { DocumentSearchRecipient } from '../models/DocumentSearchRecipient';
import { DocumentSearchResponse } from '../models/DocumentSearchResponse';
import { DocumentSearchResult } from '../models/DocumentSearchResult';
import { DocumentSearchResultFolder } from '../models/DocumentSearchResultFolder';
import { DocumentSearchResultOwner } from '../models/DocumentSearchResultOwner';
import { DocumentSearchSuggestion } from '../models/DocumentSearchSuggestion';
import { DocumentSendManualReminderConflict } from '../models/DocumentSendManualReminderConflict';
import { DocumentSendManualReminderRequest } from '../models/DocumentSendManualReminderRequest';
import { DocumentSendManualReminderResponse } from '../models/DocumentSendManualReminderResponse';
import { DocumentSendRecipient } from '../models/DocumentSendRecipient';
import { DocumentSendRequest } from '../models/DocumentSendRequest';
import { DocumentSendRequestForwardingSettings } from '../models/DocumentSendRequestForwardingSettings';
import { DocumentSendRequestSelectedApprovers } from '../models/DocumentSendRequestSelectedApprovers';
import { DocumentSendRequestSender } from '../models/DocumentSendRequestSender';
import { DocumentSendResponse } from '../models/DocumentSendResponse';
import { DocumentSendSelectedApproverAssignee } from '../models/DocumentSendSelectedApproverAssignee';
import { DocumentSendSelectedApproverStep } from '../models/DocumentSendSelectedApproverStep';
import { DocumentSendSelectedApproverStepGroup } from '../models/DocumentSendSelectedApproverStepGroup';
import { DocumentSettingsResponse } from '../models/DocumentSettingsResponse';
import { DocumentSettingsUpdateRequest } from '../models/DocumentSettingsUpdateRequest';
import { DocumentStatusEnum } from '../models/DocumentStatusEnum';
import { DocumentStatusRequestEnum } from '../models/DocumentStatusRequestEnum';
import { DocumentStatusResponse } from '../models/DocumentStatusResponse';
import { DocumentStatusUpdateRequest } from '../models/DocumentStatusUpdateRequest';
import { DocumentStatusUpdateRequestStatusEnum } from '../models/DocumentStatusUpdateRequestStatusEnum';
import { DocumentSummaryResponse } from '../models/DocumentSummaryResponse';
import { DocumentSummaryTypeEnum } from '../models/DocumentSummaryTypeEnum';
import { DocumentTextBlock } from '../models/DocumentTextBlock';
import { DocumentTransferAllOwnershipRequest } from '../models/DocumentTransferAllOwnershipRequest';
import { DocumentTransferOwnershipRequest } from '../models/DocumentTransferOwnershipRequest';
import { DocumentUpdateRequest } from '../models/DocumentUpdateRequest';
import { DocumentUpdateRequestFieldValue } from '../models/DocumentUpdateRequestFieldValue';
import { DocumentsBulkDeleteRequestItem } from '../models/DocumentsBulkDeleteRequestItem';
import { DocumentsBulkDeleteResponse } from '../models/DocumentsBulkDeleteResponse';
import { DocumentsFolderCreateRequest } from '../models/DocumentsFolderCreateRequest';
import { DocumentsFolderCreateResponse } from '../models/DocumentsFolderCreateResponse';
import { DocumentsFolderListItem } from '../models/DocumentsFolderListItem';
import { DocumentsFolderListResponse } from '../models/DocumentsFolderListResponse';
import { DocumentsFolderUpdateRequest } from '../models/DocumentsFolderUpdateRequest';
import { DocumentsFolderUpdateResponse } from '../models/DocumentsFolderUpdateResponse';
import { DocxExportTaskResponse } from '../models/DocxExportTaskResponse';
import { DocxExportTaskResponseDocxItem } from '../models/DocxExportTaskResponseDocxItem';
import { DsvNamedItem } from '../models/DsvNamedItem';
import { DsvNamedItemCreate } from '../models/DsvNamedItemCreate';
import { DsvNamedItemsCreateRequest } from '../models/DsvNamedItemsCreateRequest';
import { DsvNamedItemsCreateResponse } from '../models/DsvNamedItemsCreateResponse';
import { EditingSessionRequest } from '../models/EditingSessionRequest';
import { EditingSessionResponseBase } from '../models/EditingSessionResponseBase';
import { ErrorDetail } from '../models/ErrorDetail';
import { Field } from '../models/Field';
import { FieldBase } from '../models/FieldBase';
import { FieldBaseAssignedTo } from '../models/FieldBaseAssignedTo';
import { FieldCheckbox } from '../models/FieldCheckbox';
import { FieldCollectFile } from '../models/FieldCollectFile';
import { FieldCollectFileValue } from '../models/FieldCollectFileValue';
import { FieldDate } from '../models/FieldDate';
import { FieldDropdown } from '../models/FieldDropdown';
import { FieldInitials } from '../models/FieldInitials';
import { FieldPayment } from '../models/FieldPayment';
import { FieldRadioButtons } from '../models/FieldRadioButtons';
import { FieldSignature } from '../models/FieldSignature';
import { FieldStamp } from '../models/FieldStamp';
import { FieldText } from '../models/FieldText';
import { FormListItem } from '../models/FormListItem';
import { FormListResponse } from '../models/FormListResponse';
import { GeneralDocumentTypeEnum } from '../models/GeneralDocumentTypeEnum';
import { HighLevelDocumentTypeEnum } from '../models/HighLevelDocumentTypeEnum';
import { IdentityBase } from '../models/IdentityBase';
import { LinkedObjectChild } from '../models/LinkedObjectChild';
import { LinkedObjectCreateRequest } from '../models/LinkedObjectCreateRequest';
import { LinkedObjectCreateResponse } from '../models/LinkedObjectCreateResponse';
import { LinkedObjectDocumentItem } from '../models/LinkedObjectDocumentItem';
import { LinkedObjectListResponse } from '../models/LinkedObjectListResponse';
import { LinkedObjectRefreshError } from '../models/LinkedObjectRefreshError';
import { LinkedObjectRefreshIntegrationError } from '../models/LinkedObjectRefreshIntegrationError';
import { LinkedObjectRefreshIntegrationErrorItem } from '../models/LinkedObjectRefreshIntegrationErrorItem';
import { LinkedObjectRefreshRequestError } from '../models/LinkedObjectRefreshRequestError';
import { LinkedObjectRefreshRequestErrorDetail } from '../models/LinkedObjectRefreshRequestErrorDetail';
import { MemberCreateRequest } from '../models/MemberCreateRequest';
import { MemberCreateResponse } from '../models/MemberCreateResponse';
import { MemberDetailsResponse } from '../models/MemberDetailsResponse';
import { MemberListResponse } from '../models/MemberListResponse';
import { MemberNotFoundError } from '../models/MemberNotFoundError';
import { MemberRemoveError } from '../models/MemberRemoveError';
import { MemberRequestError } from '../models/MemberRequestError';
import { MemberRoleUpdateError } from '../models/MemberRoleUpdateError';
import { MemberRoleUpdateErrorDetail } from '../models/MemberRoleUpdateErrorDetail';
import { MemberRoleUpdateRequest } from '../models/MemberRoleUpdateRequest';
import { MemberRoleUpdateResponse } from '../models/MemberRoleUpdateResponse';
import { MemberTokenCreateRequest } from '../models/MemberTokenCreateRequest';
import { MemberTokenCreateResponse } from '../models/MemberTokenCreateResponse';
import { NotFoundError } from '../models/NotFoundError';
import { NotarizationCreateInvitee } from '../models/NotarizationCreateInvitee';
import { NotarizationCreateRequest } from '../models/NotarizationCreateRequest';
import { NotarizationCreateRequestInvitation } from '../models/NotarizationCreateRequestInvitation';
import { NotarizationCreateRequestNotary } from '../models/NotarizationCreateRequestNotary';
import { NotarizationCreateResponse } from '../models/NotarizationCreateResponse';
import { NotarizationCreateResponseCreatedBy } from '../models/NotarizationCreateResponseCreatedBy';
import { NotarizationCreateResponseInvitee } from '../models/NotarizationCreateResponseInvitee';
import { NotarizationRequestDetailsResponse } from '../models/NotarizationRequestDetailsResponse';
import { NotarizationRequestDetailsResponseCreatedBy } from '../models/NotarizationRequestDetailsResponseCreatedBy';
import { NotarizationRequestDetailsResponseRecording } from '../models/NotarizationRequestDetailsResponseRecording';
import { NotarizationRequestInvitee } from '../models/NotarizationRequestInvitee';
import { NotarizationRequestListItem } from '../models/NotarizationRequestListItem';
import { NotarizationRequestListResponse } from '../models/NotarizationRequestListResponse';
import { NotarizationSignedDocument } from '../models/NotarizationSignedDocument';
import { NotaryListItem } from '../models/NotaryListItem';
import { NotaryListResponse } from '../models/NotaryListResponse';
import { OAuth2AccessTokenError } from '../models/OAuth2AccessTokenError';
import { OAuth2AccessTokenResponse } from '../models/OAuth2AccessTokenResponse';
import { PermissionError } from '../models/PermissionError';
import { PermissionErrorDetail } from '../models/PermissionErrorDetail';
import { PricingResponse } from '../models/PricingResponse';
import { PricingTableRequest } from '../models/PricingTableRequest';
import { PricingTableRequestRow } from '../models/PricingTableRequestRow';
import { PricingTableRequestRowData } from '../models/PricingTableRequestRowData';
import { PricingTableRequestRowImage } from '../models/PricingTableRequestRowImage';
import { PricingTableRequestRowOptions } from '../models/PricingTableRequestRowOptions';
import { PricingTableRequestRowTier } from '../models/PricingTableRequestRowTier';
import { PricingTableRequestSection } from '../models/PricingTableRequestSection';
import { PricingTableResponse } from '../models/PricingTableResponse';
import { PricingTableResponseColumn } from '../models/PricingTableResponseColumn';
import { PricingTableResponseItem } from '../models/PricingTableResponseItem';
import { PricingTableResponseItemDiscount } from '../models/PricingTableResponseItemDiscount';
import { PricingTableResponseItemOptions } from '../models/PricingTableResponseItemOptions';
import { PricingTableResponseSummary } from '../models/PricingTableResponseSummary';
import { PrivacySettings } from '../models/PrivacySettings';
import { PrivacySettingsUpdateRequest } from '../models/PrivacySettingsUpdateRequest';
import { ProductCatalogCatalogCustomBundleItem } from '../models/ProductCatalogCatalogCustomBundleItem';
import { ProductCatalogCatalogItemInBundle } from '../models/ProductCatalogCatalogItemInBundle';
import { ProductCatalogCustomBundleItemNoId } from '../models/ProductCatalogCustomBundleItemNoId';
import { ProductCatalogCustomCatalogItemInBundle } from '../models/ProductCatalogCustomCatalogItemInBundle';
import { ProductCatalogItemCustomField } from '../models/ProductCatalogItemCustomField';
import { ProductCatalogItemImage } from '../models/ProductCatalogItemImage';
import { ProductCatalogItemPriceConfiguration } from '../models/ProductCatalogItemPriceConfiguration';
import { ProductCatalogItemPriceConfigurationResponse } from '../models/ProductCatalogItemPriceConfigurationResponse';
import { ProductCatalogItemPriceTier } from '../models/ProductCatalogItemPriceTier';
import { ProductCatalogItemRequest } from '../models/ProductCatalogItemRequest';
import { ProductCatalogItemRequestBundleItem } from '../models/ProductCatalogItemRequestBundleItem';
import { ProductCatalogItemRequestBundleItemItemOrUuid } from '../models/ProductCatalogItemRequestBundleItemItemOrUuid';
import { ProductCatalogItemResponse } from '../models/ProductCatalogItemResponse';
import { ProductCatalogItemResponseBundleItem } from '../models/ProductCatalogItemResponseBundleItem';
import { ProductCatalogItemResponseBundleItemItem } from '../models/ProductCatalogItemResponseBundleItemItem';
import { ProductCatalogItemSearchListItem } from '../models/ProductCatalogItemSearchListItem';
import { ProductCatalogItemSearchListResponse } from '../models/ProductCatalogItemSearchListResponse';
import { ProductCatalogItemUpdateBundleItem } from '../models/ProductCatalogItemUpdateBundleItem';
import { ProductCatalogItemUpdateBundleItemItemOrUuid } from '../models/ProductCatalogItemUpdateBundleItemItemOrUuid';
import { ProductCatalogItemUpdateRequest } from '../models/ProductCatalogItemUpdateRequest';
import { ProductCatalogItemUpdateRequestProductVariant } from '../models/ProductCatalogItemUpdateRequestProductVariant';
import { ProductCatalogItemVariant } from '../models/ProductCatalogItemVariant';
import { ProductCatalogPricingMethodEnum } from '../models/ProductCatalogPricingMethodEnum';
import { ProductCatalogTypeEnum } from '../models/ProductCatalogTypeEnum';
import { QuoteColumnOption } from '../models/QuoteColumnOption';
import { QuoteResponse } from '../models/QuoteResponse';
import { QuoteResponseMergeRule } from '../models/QuoteResponseMergeRule';
import { QuoteResponseMergeRuleAction } from '../models/QuoteResponseMergeRuleAction';
import { QuoteResponseMergeRuleComparison } from '../models/QuoteResponseMergeRuleComparison';
import { QuoteResponseMergeRuleCondition } from '../models/QuoteResponseMergeRuleCondition';
import { QuoteResponseRecurringSubtotal } from '../models/QuoteResponseRecurringSubtotal';
import { QuoteResponseSection } from '../models/QuoteResponseSection';
import { QuoteResponseSectionColumn } from '../models/QuoteResponseSectionColumn';
import { QuoteResponseSectionItem } from '../models/QuoteResponseSectionItem';
import { QuoteResponseSectionItemDiscountsValue } from '../models/QuoteResponseSectionItemDiscountsValue';
import { QuoteResponseSectionItemOptions } from '../models/QuoteResponseSectionItemOptions';
import { QuoteResponseSectionSummary } from '../models/QuoteResponseSectionSummary';
import { QuoteResponseSettings } from '../models/QuoteResponseSettings';
import { QuoteResponseSummary } from '../models/QuoteResponseSummary';
import { QuoteSectionSettings } from '../models/QuoteSectionSettings';
import { QuoteUpdateRequest } from '../models/QuoteUpdateRequest';
import { QuoteUpdateRequestBillingFrequencyEnum } from '../models/QuoteUpdateRequestBillingFrequencyEnum';
import { QuoteUpdateRequestDiscountTypeEnum } from '../models/QuoteUpdateRequestDiscountTypeEnum';
import { QuoteUpdateRequestPriceTier } from '../models/QuoteUpdateRequestPriceTier';
import { QuoteUpdateRequestSettings } from '../models/QuoteUpdateRequestSettings';
import { QuoteUpdateRequestSettingsSelectionTypeTypeEnum } from '../models/QuoteUpdateRequestSettingsSelectionTypeTypeEnum';
import { QuoteUpdateRequestSummary } from '../models/QuoteUpdateRequestSummary';
import { QuoteUpdateRequestSummaryDiscountsValue } from '../models/QuoteUpdateRequestSummaryDiscountsValue';
import { QuotesBatchUpdateItem } from '../models/QuotesBatchUpdateItem';
import { QuotesBatchUpdateRequest } from '../models/QuotesBatchUpdateRequest';
import { QuotesBatchUpdateResponse } from '../models/QuotesBatchUpdateResponse';
import { QuotesBatchUpdateResult } from '../models/QuotesBatchUpdateResult';
import { QuotesBatchUpdateResultBase } from '../models/QuotesBatchUpdateResultBase';
import { QuotesBatchUpdateResultInternalError } from '../models/QuotesBatchUpdateResultInternalError';
import { QuotesBatchUpdateResultItemStatusEnum } from '../models/QuotesBatchUpdateResultItemStatusEnum';
import { QuotesBatchUpdateResultNotFound } from '../models/QuotesBatchUpdateResultNotFound';
import { QuotesBatchUpdateResultNotInDocument } from '../models/QuotesBatchUpdateResultNotInDocument';
import { QuotesBatchUpdateResultOk } from '../models/QuotesBatchUpdateResultOk';
import { QuotesBatchUpdateResultValidationError } from '../models/QuotesBatchUpdateResultValidationError';
import { RecipientAssignedTo } from '../models/RecipientAssignedTo';
import { RecipientAssignmentDetails } from '../models/RecipientAssignmentDetails';
import { RecipientDeliveryMethods } from '../models/RecipientDeliveryMethods';
import { RecipientKindEnum } from '../models/RecipientKindEnum';
import { RecipientPersonalDetails } from '../models/RecipientPersonalDetails';
import { RecipientRedirect } from '../models/RecipientRedirect';
import { RecipientRedirectSettings } from '../models/RecipientRedirectSettings';
import { RecipientTypeEnum } from '../models/RecipientTypeEnum';
import { RecipientVerificationPlaceEnum } from '../models/RecipientVerificationPlaceEnum';
import { RecipientVerificationSettings } from '../models/RecipientVerificationSettings';
import { RecipientVerificationSettingsEmailOtpVerification } from '../models/RecipientVerificationSettingsEmailOtpVerification';
import { RecipientVerificationSettingsIdVerification } from '../models/RecipientVerificationSettingsIdVerification';
import { RecipientVerificationSettingsKbaVerification } from '../models/RecipientVerificationSettingsKbaVerification';
import { RecipientVerificationSettingsPasscodeVerification } from '../models/RecipientVerificationSettingsPasscodeVerification';
import { RecipientVerificationSettingsPhoneVerification } from '../models/RecipientVerificationSettingsPhoneVerification';
import { RecipientVerificationSettingsResponse } from '../models/RecipientVerificationSettingsResponse';
import { RecipientsGroupAssignedTo } from '../models/RecipientsGroupAssignedTo';
import { RecipientsGroupAssignedToMember } from '../models/RecipientsGroupAssignedToMember';
import { RequestError } from '../models/RequestError';
import { RequestTooLargeError } from '../models/RequestTooLargeError';
import { ResourceLink } from '../models/ResourceLink';
import { RoleAssignedTo } from '../models/RoleAssignedTo';
import { SectionInfoResponse } from '../models/SectionInfoResponse';
import { SmsOptOutChangelogListItem } from '../models/SmsOptOutChangelogListItem';
import { SmsOptOutChangelogListResponse } from '../models/SmsOptOutChangelogListResponse';
import { SourceFileUrl } from '../models/SourceFileUrl';
import { TableBlockSummary } from '../models/TableBlockSummary';
import { TableCell } from '../models/TableCell';
import { TableRequest } from '../models/TableRequest';
import { TableRequestData } from '../models/TableRequestData';
import { TableRequestSection } from '../models/TableRequestSection';
import { TemplateCreateFromUrlRequest } from '../models/TemplateCreateFromUrlRequest';
import { TemplateCreateRequest } from '../models/TemplateCreateRequest';
import { TemplateCreateRequestOwner } from '../models/TemplateCreateRequestOwner';
import { TemplateCreateResponse } from '../models/TemplateCreateResponse';
import { TemplateDetailsContentPlaceholder } from '../models/TemplateDetailsContentPlaceholder';
import { TemplateDetailsImage } from '../models/TemplateDetailsImage';
import { TemplateDetailsPreassignedMember } from '../models/TemplateDetailsPreassignedMember';
import { TemplateDetailsResponse } from '../models/TemplateDetailsResponse';
import { TemplateDetailsResponseCreatedBy } from '../models/TemplateDetailsResponseCreatedBy';
import { TemplateDetailsRole } from '../models/TemplateDetailsRole';
import { TemplateDetailsRolePreassignedPerson } from '../models/TemplateDetailsRolePreassignedPerson';
import { TemplateDuplicateRequest } from '../models/TemplateDuplicateRequest';
import { TemplateDuplicateResponse } from '../models/TemplateDuplicateResponse';
import { TemplateDuplicateResponseMeta } from '../models/TemplateDuplicateResponseMeta';
import { TemplateEditingSessionCreateResponse } from '../models/TemplateEditingSessionCreateResponse';
import { TemplateField } from '../models/TemplateField';
import { TemplateFieldBase } from '../models/TemplateFieldBase';
import { TemplateFieldCheckbox } from '../models/TemplateFieldCheckbox';
import { TemplateFieldCollectFile } from '../models/TemplateFieldCollectFile';
import { TemplateFieldDate } from '../models/TemplateFieldDate';
import { TemplateFieldDropdown } from '../models/TemplateFieldDropdown';
import { TemplateFieldInitials } from '../models/TemplateFieldInitials';
import { TemplateFieldPayment } from '../models/TemplateFieldPayment';
import { TemplateFieldRadioButtons } from '../models/TemplateFieldRadioButtons';
import { TemplateFieldSignature } from '../models/TemplateFieldSignature';
import { TemplateFieldStamp } from '../models/TemplateFieldStamp';
import { TemplateFieldText } from '../models/TemplateFieldText';
import { TemplateListResponse } from '../models/TemplateListResponse';
import { TemplatePricingResponse } from '../models/TemplatePricingResponse';
import { TemplatePricingTableResponse } from '../models/TemplatePricingTableResponse';
import { TemplateRoleUpdateItem } from '../models/TemplateRoleUpdateItem';
import { TemplateSettingsResponse } from '../models/TemplateSettingsResponse';
import { TemplateSettingsUpdateRequest } from '../models/TemplateSettingsUpdateRequest';
import { TemplateSharesRequest } from '../models/TemplateSharesRequest';
import { TemplateSharesResponse } from '../models/TemplateSharesResponse';
import { TemplateStatusResponse } from '../models/TemplateStatusResponse';
import { TemplateUpdateRequest } from '../models/TemplateUpdateRequest';
import { TemplatesFolderCreateRequest } from '../models/TemplatesFolderCreateRequest';
import { TemplatesFolderCreateResponse } from '../models/TemplatesFolderCreateResponse';
import { TemplatesFolderListItem } from '../models/TemplatesFolderListItem';
import { TemplatesFolderListResponse } from '../models/TemplatesFolderListResponse';
import { TemplatesFolderUpdateRequest } from '../models/TemplatesFolderUpdateRequest';
import { TemplatesFolderUpdateResponse } from '../models/TemplatesFolderUpdateResponse';
import { Token } from '../models/Token';
import { TokenValue } from '../models/TokenValue';
import { TooManyRequestsError } from '../models/TooManyRequestsError';
import { UpdateDocumentActor } from '../models/UpdateDocumentActor';
import { UpdateDocumentRecipient } from '../models/UpdateDocumentRecipient';
import { UpdateDocumentRecipientGroup } from '../models/UpdateDocumentRecipientGroup';
import { UpdateIntegrationQuoteSection } from '../models/UpdateIntegrationQuoteSection';
import { UpdateIntegrationQuoteSectionColumn } from '../models/UpdateIntegrationQuoteSectionColumn';
import { UpdateIntegrationQuoteSectionItem } from '../models/UpdateIntegrationQuoteSectionItem';
import { UpdateIntegrationQuoteSectionItemOptions } from '../models/UpdateIntegrationQuoteSectionItemOptions';
import { UpdateIntegrationQuoteSectionItemPriceSettings } from '../models/UpdateIntegrationQuoteSectionItemPriceSettings';
import { UpdateIntegrationQuoteSectionSettings } from '../models/UpdateIntegrationQuoteSectionSettings';
import { UploadSectionBase } from '../models/UploadSectionBase';
import { UploadSectionByFileBase } from '../models/UploadSectionByFileBase';
import { UploadSectionByFileRequest } from '../models/UploadSectionByFileRequest';
import { UploadSectionByTemplateRequest } from '../models/UploadSectionByTemplateRequest';
import { UploadSectionContentLibraryItem } from '../models/UploadSectionContentLibraryItem';
import { UploadSectionContentPlaceholder } from '../models/UploadSectionContentPlaceholder';
import { UploadSectionListItem } from '../models/UploadSectionListItem';
import { UploadSectionListResponse } from '../models/UploadSectionListResponse';
import { UploadSectionRequest } from '../models/UploadSectionRequest';
import { UploadSectionResponse } from '../models/UploadSectionResponse';
import { UploadSectionStatusEnum } from '../models/UploadSectionStatusEnum';
import { UploadSectionStatusResponse } from '../models/UploadSectionStatusResponse';
import { UserCreateRequest } from '../models/UserCreateRequest';
import { UserCreateRequestUser } from '../models/UserCreateRequestUser';
import { UserCreateResponse } from '../models/UserCreateResponse';
import { UserCreateResponseWorkspace } from '../models/UserCreateResponseWorkspace';
import { UserCreateWorkspace } from '../models/UserCreateWorkspace';
import { UserDetailsResponse } from '../models/UserDetailsResponse';
import { UserLicenseEnum } from '../models/UserLicenseEnum';
import { UserListItem } from '../models/UserListItem';
import { UserListItemWorkspace } from '../models/UserListItemWorkspace';
import { UserListResponse } from '../models/UserListResponse';
import { UserRequestError } from '../models/UserRequestError';
import { UserWorkspaceMembership } from '../models/UserWorkspaceMembership';
import { ValidationError } from '../models/ValidationError';
import { WebhookEventDetailsResponse } from '../models/WebhookEventDetailsResponse';
import { WebhookEventErrorEnum } from '../models/WebhookEventErrorEnum';
import { WebhookEventHttpStatusCodeGroupEnum } from '../models/WebhookEventHttpStatusCodeGroupEnum';
import { WebhookEventItemResponse } from '../models/WebhookEventItemResponse';
import { WebhookEventPageResponse } from '../models/WebhookEventPageResponse';
import { WebhookEventTriggerEnum } from '../models/WebhookEventTriggerEnum';
import { WebhookSubscriptionCreateRequest } from '../models/WebhookSubscriptionCreateRequest';
import { WebhookSubscriptionItemResponse } from '../models/WebhookSubscriptionItemResponse';
import { WebhookSubscriptionListResponse } from '../models/WebhookSubscriptionListResponse';
import { WebhookSubscriptionPayloadEnum } from '../models/WebhookSubscriptionPayloadEnum';
import { WebhookSubscriptionSharedKeyResponse } from '../models/WebhookSubscriptionSharedKeyResponse';
import { WebhookSubscriptionStatusEnum } from '../models/WebhookSubscriptionStatusEnum';
import { WebhookSubscriptionTriggerEnum } from '../models/WebhookSubscriptionTriggerEnum';
import { WebhookSubscriptionUpdateRequest } from '../models/WebhookSubscriptionUpdateRequest';
import { WorkspaceBranding } from '../models/WorkspaceBranding';
import { WorkspaceCreateRequest } from '../models/WorkspaceCreateRequest';
import { WorkspaceCreateRequestSettings } from '../models/WorkspaceCreateRequestSettings';
import { WorkspaceCreateResponse } from '../models/WorkspaceCreateResponse';
import { WorkspaceListItem } from '../models/WorkspaceListItem';
import { WorkspaceListResponse } from '../models/WorkspaceListResponse';
import { WorkspaceMemberRoleEnum } from '../models/WorkspaceMemberRoleEnum';
import { WorkspaceUpdateRequest } from '../models/WorkspaceUpdateRequest';
import { WorkspaceUpdateResponse } from '../models/WorkspaceUpdateResponse';

import { ObservableAPILogsApi } from "./ObservableAPI";
import { APILogsApiRequestFactory, APILogsApiResponseProcessor} from "../apis/APILogsApi";

export interface APILogsApiDetailsLogRequest {
    /**
     * Log event id.
     * Defaults to: undefined
     * @type string
     * @memberof APILogsApidetailsLog
     */
    logId: string
}

export interface APILogsApiDetailsLogV2Request {
    /**
     * Log event id.
     * Defaults to: undefined
     * @type string
     * @memberof APILogsApidetailsLogV2
     */
    logId: string
}

export interface APILogsApiListLogsRequest {
    /**
     * Determines a point in time from which logs should be fetched. Either a specific ISO 8601 datetime or a relative identifier such as \&quot;-90d\&quot; (for past 90 days).
     * Defaults to: &#39;-90d&#39;
     * @type string
     * @memberof APILogsApilistLogs
     */
    since?: string
    /**
     * Determines a point in time from which logs should be fetched. Either a specific ISO 8601 datetime or a relative identifier such as \&quot;-10d\&quot; (for past 10 days) or a special \&quot;now\&quot; value.
     * Defaults to: undefined
     * @type string
     * @memberof APILogsApilistLogs
     */
    to?: string
    /**
     * The amount of items on each page. The total number of accessible items (&#x60;count × page&#x60;) must not exceed 10,000.
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 100
     * @type number
     * @memberof APILogsApilistLogs
     */
    count?: number
    /**
     * Returns page of the results by number. The total number of accessible items (&#x60;count × page&#x60;) must not exceed 10,000.
     * Minimum: 1
     * Defaults to: 1
     * @type number
     * @memberof APILogsApilistLogs
     */
    page?: number
    /**
     * Returns only the predefined status codes.
     * Defaults to: undefined
     * @type Array&lt;ApiLogStatusEnum&gt;
     * @memberof APILogsApilistLogs
     */
    statuses?: Array<ApiLogStatusEnum>
    /**
     * Returns only the predefined HTTP methods. Allows GET, POST, PUT, PATCH, and DELETE.
     * Defaults to: undefined
     * @type Array&lt;ApiLogMethodEnum&gt;
     * @memberof APILogsApilistLogs
     */
    methods?: Array<ApiLogMethodEnum>
    /**
     * Returns the results containing a string.
     * Defaults to: undefined
     * @type string
     * @memberof APILogsApilistLogs
     */
    search?: string
    /**
     * Returns logs for production/sandbox.
     * Defaults to: undefined
     * @type ApiLogEnvironmentTypeEnum
     * @memberof APILogsApilistLogs
     */
    environmentType?: ApiLogEnvironmentTypeEnum
}

export interface APILogsApiListLogsV2Request {
    /**
     * Determines a point in time from which logs should be fetched. Either a specific ISO 8601 datetime or a relative identifier such as \&quot;-90d\&quot; (for past 90 days).
     * Defaults to: &#39;-90d&#39;
     * @type string
     * @memberof APILogsApilistLogsV2
     */
    since?: string
    /**
     * Determines a point in time from which logs should be fetched. Either a specific ISO 8601 datetime or a relative identifier such as \&quot;-10d\&quot; (for past 10 days) or a special \&quot;now\&quot; value.
     * Defaults to: undefined
     * @type string
     * @memberof APILogsApilistLogsV2
     */
    to?: string
    /**
     * The amount of items on each page. The total number of accessible items (&#x60;count × page&#x60;) must not exceed 10,000.
     * Minimum: 1
     * Maximum: 1000
     * Defaults to: 100
     * @type number
     * @memberof APILogsApilistLogsV2
     */
    count?: number
    /**
     * Returns page of the results by number. The total number of accessible items (&#x60;count × page&#x60;) must not exceed 10,000.
     * Minimum: 1
     * Defaults to: 1
     * @type number
     * @memberof APILogsApilistLogsV2
     */
    page?: number
    /**
     * Returns only the predefined status codes.
     * Defaults to: undefined
     * @type Array&lt;ApiLogStatusEnum&gt;
     * @memberof APILogsApilistLogsV2
     */
    statuses?: Array<ApiLogStatusEnum>
    /**
     * Returns only the predefined HTTP methods. Allows GET, POST, PUT, PATCH, and DELETE.
     * Defaults to: undefined
     * @type Array&lt;ApiLogMethodEnum&gt;
     * @memberof APILogsApilistLogsV2
     */
    methods?: Array<ApiLogMethodEnum>
    /**
     * Returns the results containing a string.
     * Defaults to: undefined
     * @type string
     * @memberof APILogsApilistLogsV2
     */
    search?: string
    /**
     * Returns logs for production/sandbox.
     * Defaults to: undefined
     * @type ApiLogEnvironmentTypeEnum
     * @memberof APILogsApilistLogsV2
     */
    environmentType?: ApiLogEnvironmentTypeEnum
}

export class ObjectAPILogsApi {
    private api: ObservableAPILogsApi

    public constructor(configuration: Configuration, requestFactory?: APILogsApiRequestFactory, responseProcessor?: APILogsApiResponseProcessor) {
        this.api = new ObservableAPILogsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Returns details of the specific API log event.
     * Get Legacy API Log Details
     * @param param the request object
     */
    public detailsLogWithHttpInfo(param: APILogsApiDetailsLogRequest, options?: ConfigurationOptions): Promise<HttpInfo<ApiLogDetailsResponse>> {
        return this.api.detailsLogWithHttpInfo(param.logId,  options).toPromise();
    }

    /**
     * Returns details of the specific API log event.
     * Get Legacy API Log Details
     * @param param the request object
     */
    public detailsLog(param: APILogsApiDetailsLogRequest, options?: ConfigurationOptions): Promise<ApiLogDetailsResponse> {
        return this.api.detailsLog(param.logId,  options).toPromise();
    }

    /**
     * Returns details of the specific API log event.
     * Get API Log Details
     * @param param the request object
     */
    public detailsLogV2WithHttpInfo(param: APILogsApiDetailsLogV2Request, options?: ConfigurationOptions): Promise<HttpInfo<ApiLogDetailsResponse>> {
        return this.api.detailsLogV2WithHttpInfo(param.logId,  options).toPromise();
    }

    /**
     * Returns details of the specific API log event.
     * Get API Log Details
     * @param param the request object
     */
    public detailsLogV2(param: APILogsApiDetailsLogV2Request, options?: ConfigurationOptions): Promise<ApiLogDetailsResponse> {
        return this.api.detailsLogV2(param.logId,  options).toPromise();
    }

    /**
     * Get the list of all logs within the selected workspace.\\ Optionally filter by date, page, and `#` of items per page.
     * List Legacy API Logs
     * @param param the request object
     */
    public listLogsWithHttpInfo(param: APILogsApiListLogsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<ApiLogListResponse>> {
        return this.api.listLogsWithHttpInfo(param.since, param.to, param.count, param.page, param.statuses, param.methods, param.search, param.environmentType,  options).toPromise();
    }

    /**
     * Get the list of all logs within the selected workspace.\\ Optionally filter by date, page, and `#` of items per page.
     * List Legacy API Logs
     * @param param the request object
     */
    public listLogs(param: APILogsApiListLogsRequest = {}, options?: ConfigurationOptions): Promise<ApiLogListResponse> {
        return this.api.listLogs(param.since, param.to, param.count, param.page, param.statuses, param.methods, param.search, param.environmentType,  options).toPromise();
    }

    /**
     * Get the list of all logs within the selected workspace.\\ Optionally filter by date, page, and `#` of items per page.
     * List API Logs
     * @param param the request object
     */
    public listLogsV2WithHttpInfo(param: APILogsApiListLogsV2Request = {}, options?: ConfigurationOptions): Promise<HttpInfo<ApiLogListResponse>> {
        return this.api.listLogsV2WithHttpInfo(param.since, param.to, param.count, param.page, param.statuses, param.methods, param.search, param.environmentType,  options).toPromise();
    }

    /**
     * Get the list of all logs within the selected workspace.\\ Optionally filter by date, page, and `#` of items per page.
     * List API Logs
     * @param param the request object
     */
    public listLogsV2(param: APILogsApiListLogsV2Request = {}, options?: ConfigurationOptions): Promise<ApiLogListResponse> {
        return this.api.listLogsV2(param.since, param.to, param.count, param.page, param.statuses, param.methods, param.search, param.environmentType,  options).toPromise();
    }

}

import { ObservableCommunicationPreferencesApi } from "./ObservableAPI";
import { CommunicationPreferencesApiRequestFactory, CommunicationPreferencesApiResponseProcessor} from "../apis/CommunicationPreferencesApi";

export interface CommunicationPreferencesApiListRecentSmsOptOutsRequest {
    /**
     * The start of the timestamp.   If no timestamp is provided, 1 hour before the current time will be used. 
     * Defaults to: undefined
     * @type Date
     * @memberof CommunicationPreferencesApilistRecentSmsOptOuts
     */
    timestampFrom?: Date
    /**
     * The end of the timestamp range.   If no timestamp is provided the current time will be used. 
     * Defaults to: undefined
     * @type Date
     * @memberof CommunicationPreferencesApilistRecentSmsOptOuts
     */
    timestampTo?: Date
}

export class ObjectCommunicationPreferencesApi {
    private api: ObservableCommunicationPreferencesApi

    public constructor(configuration: Configuration, requestFactory?: CommunicationPreferencesApiRequestFactory, responseProcessor?: CommunicationPreferencesApiResponseProcessor) {
        this.api = new ObservableCommunicationPreferencesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves a list of the most recent SMS opt-out changes for each phone numbers used in your workspace.  > 📘 You can filter results by time range using `timestamp_from` and `timestamp_to`. 
     * List Recent SMS Opt-Outs
     * @param param the request object
     */
    public listRecentSmsOptOutsWithHttpInfo(param: CommunicationPreferencesApiListRecentSmsOptOutsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<SmsOptOutChangelogListResponse>> {
        return this.api.listRecentSmsOptOutsWithHttpInfo(param.timestampFrom, param.timestampTo,  options).toPromise();
    }

    /**
     * Retrieves a list of the most recent SMS opt-out changes for each phone numbers used in your workspace.  > 📘 You can filter results by time range using `timestamp_from` and `timestamp_to`. 
     * List Recent SMS Opt-Outs
     * @param param the request object
     */
    public listRecentSmsOptOuts(param: CommunicationPreferencesApiListRecentSmsOptOutsRequest = {}, options?: ConfigurationOptions): Promise<SmsOptOutChangelogListResponse> {
        return this.api.listRecentSmsOptOuts(param.timestampFrom, param.timestampTo,  options).toPromise();
    }

}

import { ObservableContactsApi } from "./ObservableAPI";
import { ContactsApiRequestFactory, ContactsApiResponseProcessor} from "../apis/ContactsApi";

export interface ContactsApiCreateContactRequest {
    /**
     * The contact to create.
     * @type ContactCreateRequest
     * @memberof ContactsApicreateContact
     */
    contactCreateRequest: ContactCreateRequest
}

export interface ContactsApiDeleteContactRequest {
    /**
     * Contact id. 
     * Defaults to: undefined
     * @type string
     * @memberof ContactsApideleteContact
     */
    contactId: string
}

export interface ContactsApiDetailsContactRequest {
    /**
     * Contact id.
     * Defaults to: undefined
     * @type string
     * @memberof ContactsApidetailsContact
     */
    contactId: string
}

export interface ContactsApiListContactsRequest {
    /**
     * Optional search parameter. Filter results by exact match.
     * Defaults to: undefined
     * @type string
     * @memberof ContactsApilistContacts
     */
    email?: string
}

export interface ContactsApiUpdateContactRequest {
    /**
     * Contact id.
     * Defaults to: undefined
     * @type string
     * @memberof ContactsApiupdateContact
     */
    contactId: string
    /**
     * The contact fields to update.
     * @type ContactUpdateRequest
     * @memberof ContactsApiupdateContact
     */
    contactUpdateRequest: ContactUpdateRequest
}

export class ObjectContactsApi {
    private api: ObservableContactsApi

    public constructor(configuration: Configuration, requestFactory?: ContactsApiRequestFactory, responseProcessor?: ContactsApiResponseProcessor) {
        this.api = new ObservableContactsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This method adds a contact into a contacts list.
     * Create contact
     * @param param the request object
     */
    public createContactWithHttpInfo(param: ContactsApiCreateContactRequest, options?: ConfigurationOptions): Promise<HttpInfo<ContactDetailsResponse>> {
        return this.api.createContactWithHttpInfo(param.contactCreateRequest,  options).toPromise();
    }

    /**
     * This method adds a contact into a contacts list.
     * Create contact
     * @param param the request object
     */
    public createContact(param: ContactsApiCreateContactRequest, options?: ConfigurationOptions): Promise<ContactDetailsResponse> {
        return this.api.createContact(param.contactCreateRequest,  options).toPromise();
    }

    /**
     * This method deletes a contact.
     * Delete Contact
     * @param param the request object
     */
    public deleteContactWithHttpInfo(param: ContactsApiDeleteContactRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteContactWithHttpInfo(param.contactId,  options).toPromise();
    }

    /**
     * This method deletes a contact.
     * Delete Contact
     * @param param the request object
     */
    public deleteContact(param: ContactsApiDeleteContactRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteContact(param.contactId,  options).toPromise();
    }

    /**
     * Returns contact details by its ID.
     * Get Contact Details
     * @param param the request object
     */
    public detailsContactWithHttpInfo(param: ContactsApiDetailsContactRequest, options?: ConfigurationOptions): Promise<HttpInfo<ContactDetailsResponse>> {
        return this.api.detailsContactWithHttpInfo(param.contactId,  options).toPromise();
    }

    /**
     * Returns contact details by its ID.
     * Get Contact Details
     * @param param the request object
     */
    public detailsContact(param: ContactsApiDetailsContactRequest, options?: ConfigurationOptions): Promise<ContactDetailsResponse> {
        return this.api.detailsContact(param.contactId,  options).toPromise();
    }

    /**
     * This method returns a list of contacts associated with a workspace.
     * List contacts
     * @param param the request object
     */
    public listContactsWithHttpInfo(param: ContactsApiListContactsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<ContactListResponse>> {
        return this.api.listContactsWithHttpInfo(param.email,  options).toPromise();
    }

    /**
     * This method returns a list of contacts associated with a workspace.
     * List contacts
     * @param param the request object
     */
    public listContacts(param: ContactsApiListContactsRequest = {}, options?: ConfigurationOptions): Promise<ContactListResponse> {
        return this.api.listContacts(param.email,  options).toPromise();
    }

    /**
     * This method updates a contact details.
     * Update Contact
     * @param param the request object
     */
    public updateContactWithHttpInfo(param: ContactsApiUpdateContactRequest, options?: ConfigurationOptions): Promise<HttpInfo<ContactDetailsResponse>> {
        return this.api.updateContactWithHttpInfo(param.contactId, param.contactUpdateRequest,  options).toPromise();
    }

    /**
     * This method updates a contact details.
     * Update Contact
     * @param param the request object
     */
    public updateContact(param: ContactsApiUpdateContactRequest, options?: ConfigurationOptions): Promise<ContactDetailsResponse> {
        return this.api.updateContact(param.contactId, param.contactUpdateRequest,  options).toPromise();
    }

}

import { ObservableContentLibraryItemsApi } from "./ObservableAPI";
import { ContentLibraryItemsApiRequestFactory, ContentLibraryItemsApiResponseProcessor} from "../apis/ContentLibraryItemsApi";

export interface ContentLibraryItemsApiCreateContentLibraryItemRequest {
    /**
     * Content library item creation request. Provide at least the item name; the item is created empty.
     * @type ContentLibraryItemCreateFromUrlRequest
     * @memberof ContentLibraryItemsApicreateContentLibraryItem
     */
    contentLibraryItemCreateFromUrlRequest: ContentLibraryItemCreateFromUrlRequest
}

export interface ContentLibraryItemsApiCreateContentLibraryItemFromUploadRequest {
    /**
     * Binary PDF File
     * Defaults to: undefined
     * @type HttpFile
     * @memberof ContentLibraryItemsApicreateContentLibraryItemFromUpload
     */
    file?: HttpFile
    /**
     * JSON as a multipart/form-data request.
     * Defaults to: undefined
     * @type ContentLibraryItemCreateRequest
     * @memberof ContentLibraryItemsApicreateContentLibraryItemFromUpload
     */
    data?: ContentLibraryItemCreateRequest
}

export interface ContentLibraryItemsApiDetailsContentLibraryItemRequest {
    /**
     * Content Library Item ID 
     * Defaults to: undefined
     * @type string
     * @memberof ContentLibraryItemsApidetailsContentLibraryItem
     */
    contentLibraryItemId: string
}

export interface ContentLibraryItemsApiListContentLibraryItemsRequest {
    /**
     * Search query, case-insensitive. Filters the results by name; for documents, also by reference number (stored on the template level). 
     * Defaults to: undefined
     * @type string
     * @memberof ContentLibraryItemsApilistContentLibraryItems
     */
    q?: string
    /**
     * Specify content library item ID.
     * Defaults to: undefined
     * @type string
     * @memberof ContentLibraryItemsApilistContentLibraryItems
     */
    id?: string
    /**
     * Returns only the deleted content library items.
     * Defaults to: undefined
     * @type boolean
     * @memberof ContentLibraryItemsApilistContentLibraryItems
     */
    deleted?: boolean
    /**
     * The UUID of the folder where the content library items are stored.
     * Defaults to: undefined
     * @type string
     * @memberof ContentLibraryItemsApilistContentLibraryItems
     */
    folderUuid?: string
    /**
     * Specify how many content library items to return. Default is 50 content library items, maximum is 100 content library items.
     * Minimum: 1
     * Defaults to: undefined
     * @type number
     * @memberof ContentLibraryItemsApilistContentLibraryItems
     */
    count?: number
    /**
     * Specify which page of the dataset to return. 
     * Minimum: 1
     * Defaults to: undefined
     * @type number
     * @memberof ContentLibraryItemsApilistContentLibraryItems
     */
    page?: number
    /**
     * Search tag. Filter by content library item tag.
     * Defaults to: undefined
     * @type string
     * @memberof ContentLibraryItemsApilistContentLibraryItems
     */
    tag?: string
}

export interface ContentLibraryItemsApiStatusContentLibraryItemRequest {
    /**
     * Content Library Item ID 
     * Defaults to: undefined
     * @type string
     * @memberof ContentLibraryItemsApistatusContentLibraryItem
     */
    contentLibraryItemId: string
}

export class ObjectContentLibraryItemsApi {
    private api: ObservableContentLibraryItemsApi

    public constructor(configuration: Configuration, requestFactory?: ContentLibraryItemsApiRequestFactory, responseProcessor?: ContentLibraryItemsApiResponseProcessor) {
        this.api = new ObservableContentLibraryItemsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This API endpoint allows users to create an empty item in the content library. No actual content or data is required to be provided in the initial creation. 
     * Create Content Library Item
     * @param param the request object
     */
    public createContentLibraryItemWithHttpInfo(param: ContentLibraryItemsApiCreateContentLibraryItemRequest, options?: ConfigurationOptions): Promise<HttpInfo<ContentLibraryResponse>> {
        return this.api.createContentLibraryItemWithHttpInfo(param.contentLibraryItemCreateFromUrlRequest,  options).toPromise();
    }

    /**
     * This API endpoint allows users to create an empty item in the content library. No actual content or data is required to be provided in the initial creation. 
     * Create Content Library Item
     * @param param the request object
     */
    public createContentLibraryItem(param: ContentLibraryItemsApiCreateContentLibraryItemRequest, options?: ConfigurationOptions): Promise<ContentLibraryResponse> {
        return this.api.createContentLibraryItem(param.contentLibraryItemCreateFromUrlRequest,  options).toPromise();
    }

    /**
     * This asynchronous endpoint allows users to create a new CLI by uploading a file. The uploaded file is processed in the background to generate the CLI. The maximum allowable file size for upload is 100 MB. Field tags and form fields are not supported yet. Once the file is uploaded, the processing will happen asynchronously, and users need to check the status of the CLI creation. 
     * Create Content Library Item from File Upload
     * @param param the request object
     */
    public createContentLibraryItemFromUploadWithHttpInfo(param: ContentLibraryItemsApiCreateContentLibraryItemFromUploadRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<ContentLibraryResponse>> {
        return this.api.createContentLibraryItemFromUploadWithHttpInfo(param.file, param.data,  options).toPromise();
    }

    /**
     * This asynchronous endpoint allows users to create a new CLI by uploading a file. The uploaded file is processed in the background to generate the CLI. The maximum allowable file size for upload is 100 MB. Field tags and form fields are not supported yet. Once the file is uploaded, the processing will happen asynchronously, and users need to check the status of the CLI creation. 
     * Create Content Library Item from File Upload
     * @param param the request object
     */
    public createContentLibraryItemFromUpload(param: ContentLibraryItemsApiCreateContentLibraryItemFromUploadRequest = {}, options?: ConfigurationOptions): Promise<ContentLibraryResponse> {
        return this.api.createContentLibraryItemFromUpload(param.file, param.data,  options).toPromise();
    }

    /**
     * Retrieve detailed information about a specific content library item using its ID. The details include:  - **Roles** - **All fields with values** - **All tokens with values** - **Pricing information (pricing tables, products, etc)** - **Metadata** - **Tags** - **Modification Timestamps**: note that `date_modified` means any changes associated with the CLI, while `content_date_modified` logs any changes in CLI content. 
     * Get Content Library Item Details
     * @param param the request object
     */
    public detailsContentLibraryItemWithHttpInfo(param: ContentLibraryItemsApiDetailsContentLibraryItemRequest, options?: ConfigurationOptions): Promise<HttpInfo<ContentLibraryItemResponse>> {
        return this.api.detailsContentLibraryItemWithHttpInfo(param.contentLibraryItemId,  options).toPromise();
    }

    /**
     * Retrieve detailed information about a specific content library item using its ID. The details include:  - **Roles** - **All fields with values** - **All tokens with values** - **Pricing information (pricing tables, products, etc)** - **Metadata** - **Tags** - **Modification Timestamps**: note that `date_modified` means any changes associated with the CLI, while `content_date_modified` logs any changes in CLI content. 
     * Get Content Library Item Details
     * @param param the request object
     */
    public detailsContentLibraryItem(param: ContentLibraryItemsApiDetailsContentLibraryItemRequest, options?: ConfigurationOptions): Promise<ContentLibraryItemResponse> {
        return this.api.detailsContentLibraryItem(param.contentLibraryItemId,  options).toPromise();
    }

    /**
     * The endpoint retrieves items from the content library in PandaDoc. This endpoint supports filtering options to narrow down the results, allowing users to search by query, tags, folder, and more.  > ### ⚠️ Please avoid empty values for the parameters > API returns \"400\" error when any of the parameters has an empty value. Please remove such a parameter from the request or add a value. 
     * List Content Library Item
     * @param param the request object
     */
    public listContentLibraryItemsWithHttpInfo(param: ContentLibraryItemsApiListContentLibraryItemsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<ContentLibraryItemListResponse>> {
        return this.api.listContentLibraryItemsWithHttpInfo(param.q, param.id, param.deleted, param.folderUuid, param.count, param.page, param.tag,  options).toPromise();
    }

    /**
     * The endpoint retrieves items from the content library in PandaDoc. This endpoint supports filtering options to narrow down the results, allowing users to search by query, tags, folder, and more.  > ### ⚠️ Please avoid empty values for the parameters > API returns \"400\" error when any of the parameters has an empty value. Please remove such a parameter from the request or add a value. 
     * List Content Library Item
     * @param param the request object
     */
    public listContentLibraryItems(param: ContentLibraryItemsApiListContentLibraryItemsRequest = {}, options?: ConfigurationOptions): Promise<ContentLibraryItemListResponse> {
        return this.api.listContentLibraryItems(param.q, param.id, param.deleted, param.folderUuid, param.count, param.page, param.tag,  options).toPromise();
    }

    /**
     * Requesting the CLI status helps verify that a CLI is in the expected state before invoking additional API methods.  ## Available CLI Statuses  The following is a complete list of all possible CLI statuses returned:  | CLI Status | Status Description | |-----------------|--------------------| | `cli.UPLOADED`  | The CLI upload process has been initiated and is currently in progress. It will soon transition to the `cli.PROCESSED` state. | | `cli.PROCESSED` | The CLI has been successfully uploaded and created. At this stage, all aspects of the CLI are editable. | | `cli.ERROR`     | The CLI upload process has failed. Please refer to the error details in the response for more information. | 
     * Content Library Item Status
     * @param param the request object
     */
    public statusContentLibraryItemWithHttpInfo(param: ContentLibraryItemsApiStatusContentLibraryItemRequest, options?: ConfigurationOptions): Promise<HttpInfo<ContentLibraryResponse>> {
        return this.api.statusContentLibraryItemWithHttpInfo(param.contentLibraryItemId,  options).toPromise();
    }

    /**
     * Requesting the CLI status helps verify that a CLI is in the expected state before invoking additional API methods.  ## Available CLI Statuses  The following is a complete list of all possible CLI statuses returned:  | CLI Status | Status Description | |-----------------|--------------------| | `cli.UPLOADED`  | The CLI upload process has been initiated and is currently in progress. It will soon transition to the `cli.PROCESSED` state. | | `cli.PROCESSED` | The CLI has been successfully uploaded and created. At this stage, all aspects of the CLI are editable. | | `cli.ERROR`     | The CLI upload process has failed. Please refer to the error details in the response for more information. | 
     * Content Library Item Status
     * @param param the request object
     */
    public statusContentLibraryItem(param: ContentLibraryItemsApiStatusContentLibraryItemRequest, options?: ConfigurationOptions): Promise<ContentLibraryResponse> {
        return this.api.statusContentLibraryItem(param.contentLibraryItemId,  options).toPromise();
    }

}

import { ObservableCreateDocumentsApi } from "./ObservableAPI";
import { CreateDocumentsApiRequestFactory, CreateDocumentsApiResponseProcessor} from "../apis/CreateDocumentsApi";

export interface CreateDocumentsApiCreateDocumentRequest {
    /**
     * The document to create. Send &#x60;template_uuid&#x60; (with optional &#x60;recipients&#x60;, &#x60;tokens&#x60;, &#x60;fields&#x60;, &#x60;pricing_tables&#x60;, and other template data) to create a document from a PandaDoc template, or &#x60;url&#x60; to create it from a publicly available PDF. The two variants are mutually exclusive. 
     * @type DocumentCreateRequest
     * @memberof CreateDocumentsApicreateDocument
     */
    documentCreateRequest: DocumentCreateRequest
    /**
     * Set this parameter as &#x60;ev1&#x60; if you want to create a document from PDF with Classic Editor when both editors are enabled for the workspace.
     * Defaults to: undefined
     * @type string
     * @memberof CreateDocumentsApicreateDocument
     */
    editorVer?: string
    /**
     * Set this parameter as &#x60;yes&#x60; or &#x60;1&#x60; or &#x60;true&#x60; (only when upload pdf with form fields) if you want to  respect form fields properties, like &#x60;required&#x60;.
     * Defaults to: undefined
     * @type string
     * @memberof CreateDocumentsApicreateDocument
     */
    useFormFieldProperties?: string
}

export interface CreateDocumentsApiCreateDocumentFromUploadRequest {
    /**
     * Set this parameter as &#x60;ev1&#x60; if you want to create a document from PDF with Classic Editor when both editors are enabled for the workspace.
     * Defaults to: undefined
     * @type string
     * @memberof CreateDocumentsApicreateDocumentFromUpload
     */
    editorVer?: string
    /**
     * Set this parameter as &#x60;yes&#x60; or &#x60;1&#x60; or &#x60;true&#x60; (only when upload pdf with form fields) if you want to  respect form fields properties, like &#x60;required&#x60;.
     * Defaults to: undefined
     * @type string
     * @memberof CreateDocumentsApicreateDocumentFromUpload
     */
    useFormFieldProperties?: string
    /**
     * Binary PDF File
     * Defaults to: undefined
     * @type HttpFile
     * @memberof CreateDocumentsApicreateDocumentFromUpload
     */
    file?: HttpFile
    /**
     * 
     * Defaults to: undefined
     * @type DocumentCreateByPdfRequest
     * @memberof CreateDocumentsApicreateDocumentFromUpload
     */
    data?: DocumentCreateByPdfRequest
}

export class ObjectCreateDocumentsApi {
    private api: ObservableCreateDocumentsApi

    public constructor(configuration: Configuration, requestFactory?: CreateDocumentsApiRequestFactory, responseProcessor?: CreateDocumentsApiResponseProcessor) {
        this.api = new ObservableCreateDocumentsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * ## Create from a template > See the [Create document from template](https://developers.pandadoc.com/docs/create-document-from-template) tutorial for details on how to use this endpoint, as well as a sample template.  ## Create from a URL > See the [Create from public PDF](https://developers.pandadoc.com/docs/create-and-send-a-document-from-a-publicly-available-pdf) guide for info about roles and fields, as well as PDF examples. 
     * Create Document
     * @param param the request object
     */
    public createDocumentWithHttpInfo(param: CreateDocumentsApiCreateDocumentRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentCreateResponse>> {
        return this.api.createDocumentWithHttpInfo(param.documentCreateRequest, param.editorVer, param.useFormFieldProperties,  options).toPromise();
    }

    /**
     * ## Create from a template > See the [Create document from template](https://developers.pandadoc.com/docs/create-document-from-template) tutorial for details on how to use this endpoint, as well as a sample template.  ## Create from a URL > See the [Create from public PDF](https://developers.pandadoc.com/docs/create-and-send-a-document-from-a-publicly-available-pdf) guide for info about roles and fields, as well as PDF examples. 
     * Create Document
     * @param param the request object
     */
    public createDocument(param: CreateDocumentsApiCreateDocumentRequest, options?: ConfigurationOptions): Promise<DocumentCreateResponse> {
        return this.api.createDocument(param.documentCreateRequest, param.editorVer, param.useFormFieldProperties,  options).toPromise();
    }

    /**
     * ## Create from an upload > See the [Create from PDF](https://developers.pandadoc.com/docs/create-document-from-file) tutorial for the usage specifics and sample PDF files.  **Note**: A file you upload is not stored in your PandaDoc account, so you have to upload it with every request. 
     * Create Document from File Upload
     * @param param the request object
     */
    public createDocumentFromUploadWithHttpInfo(param: CreateDocumentsApiCreateDocumentFromUploadRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<DocumentCreateResponse>> {
        return this.api.createDocumentFromUploadWithHttpInfo(param.editorVer, param.useFormFieldProperties, param.file, param.data,  options).toPromise();
    }

    /**
     * ## Create from an upload > See the [Create from PDF](https://developers.pandadoc.com/docs/create-document-from-file) tutorial for the usage specifics and sample PDF files.  **Note**: A file you upload is not stored in your PandaDoc account, so you have to upload it with every request. 
     * Create Document from File Upload
     * @param param the request object
     */
    public createDocumentFromUpload(param: CreateDocumentsApiCreateDocumentFromUploadRequest = {}, options?: ConfigurationOptions): Promise<DocumentCreateResponse> {
        return this.api.createDocumentFromUpload(param.editorVer, param.useFormFieldProperties, param.file, param.data,  options).toPromise();
    }

}

import { ObservableDeleteDocumentsApi } from "./ObservableAPI";
import { DeleteDocumentsApiRequestFactory, DeleteDocumentsApiResponseProcessor} from "../apis/DeleteDocumentsApi";

export interface DeleteDocumentsApiBulkDeleteDocumentsRequest {
    /**
     * JSON array of documents to delete. Each element must be an object with an &#x60;id&#x60; property holding the ID of a document that belongs to the authenticated workspace. 
     * @type Array&lt;DocumentsBulkDeleteRequestItem&gt;
     * @memberof DeleteDocumentsApibulkDeleteDocuments
     */
    documentsBulkDeleteRequestItem: Array<DocumentsBulkDeleteRequestItem>
}

export interface DeleteDocumentsApiDeleteDocumentRequest {
    /**
     * Specify document ID.
     * Defaults to: undefined
     * @type string
     * @memberof DeleteDocumentsApideleteDocument
     */
    documentId: string
    /**
     * Set to &#x60;false&#x60; to soft-delete the document (move it to the Trash Bin, where it can be restored) instead of deleting it permanently. Defaults to &#x60;true&#x60;. 
     * Defaults to: true
     * @type boolean
     * @memberof DeleteDocumentsApideleteDocument
     */
    forever?: boolean
}

export class ObjectDeleteDocumentsApi {
    private api: ObservableDeleteDocumentsApi

    public constructor(configuration: Configuration, requestFactory?: DeleteDocumentsApiRequestFactory, responseProcessor?: DeleteDocumentsApiResponseProcessor) {
        this.api = new ObservableDeleteDocumentsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Delete multiple documents in one request by sending a JSON array. Each element must be an object with an `id` field (the document ID, same value as elsewhere in the Documents API).  The caller must have permission to delete each document. Documents must belong to the authenticated workspace.  This batch operation returns **200 OK** with a JSON body containing an `id` array of deleted document IDs. That differs from [Delete Document](#operation/delete-document) (`DELETE /public/v1/documents/{document_id}`), which returns **204 No Content** for a single document. 
     * Delete documents (bulk)
     * @param param the request object
     */
    public bulkDeleteDocumentsWithHttpInfo(param: DeleteDocumentsApiBulkDeleteDocumentsRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentsBulkDeleteResponse>> {
        return this.api.bulkDeleteDocumentsWithHttpInfo(param.documentsBulkDeleteRequestItem,  options).toPromise();
    }

    /**
     * Delete multiple documents in one request by sending a JSON array. Each element must be an object with an `id` field (the document ID, same value as elsewhere in the Documents API).  The caller must have permission to delete each document. Documents must belong to the authenticated workspace.  This batch operation returns **200 OK** with a JSON body containing an `id` array of deleted document IDs. That differs from [Delete Document](#operation/delete-document) (`DELETE /public/v1/documents/{document_id}`), which returns **204 No Content** for a single document. 
     * Delete documents (bulk)
     * @param param the request object
     */
    public bulkDeleteDocuments(param: DeleteDocumentsApiBulkDeleteDocumentsRequest, options?: ConfigurationOptions): Promise<DocumentsBulkDeleteResponse> {
        return this.api.bulkDeleteDocuments(param.documentsBulkDeleteRequestItem,  options).toPromise();
    }

    /**
     * Delete a document by ID. 
     * Delete Document
     * @param param the request object
     */
    public deleteDocumentWithHttpInfo(param: DeleteDocumentsApiDeleteDocumentRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteDocumentWithHttpInfo(param.documentId, param.forever,  options).toPromise();
    }

    /**
     * Delete a document by ID. 
     * Delete Document
     * @param param the request object
     */
    public deleteDocument(param: DeleteDocumentsApiDeleteDocumentRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteDocument(param.documentId, param.forever,  options).toPromise();
    }

}

import { ObservableDocumentAttachmentsApi } from "./ObservableAPI";
import { DocumentAttachmentsApiRequestFactory, DocumentAttachmentsApiResponseProcessor} from "../apis/DocumentAttachmentsApi";

export interface DocumentAttachmentsApiCreateDocumentAttachmentRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApicreateDocumentAttachment
     */
    documentId: string
    /**
     * The attachment to create: a publicly accessible &#x60;source&#x60; URL of the file, plus the &#x60;name&#x60; it should be stored under in the document. 
     * @type DocumentAttachmentRequest
     * @memberof DocumentAttachmentsApicreateDocumentAttachment
     */
    documentAttachmentRequest: DocumentAttachmentRequest
}

export interface DocumentAttachmentsApiCreateDocumentAttachmentFromUploadRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApicreateDocumentAttachmentFromUpload
     */
    documentId: string
    /**
     * Binary file to be attached to a document. The file can be at most 50 MB (52,428,800 bytes).
     * Defaults to: undefined
     * @type HttpFile
     * @memberof DocumentAttachmentsApicreateDocumentAttachmentFromUpload
     */
    file?: HttpFile
    /**
     * Optional name to set for uploaded file
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApicreateDocumentAttachmentFromUpload
     */
    name?: string
}

export interface DocumentAttachmentsApiDeleteDocumentAttachmentRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApideleteDocumentAttachment
     */
    documentId: string
    /**
     * Attachment UUID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApideleteDocumentAttachment
     */
    attachmentId: string
}

export interface DocumentAttachmentsApiDetailsDocumentAttachmentRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApidetailsDocumentAttachment
     */
    documentId: string
    /**
     * Attachment UUID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApidetailsDocumentAttachment
     */
    attachmentId: string
}

export interface DocumentAttachmentsApiDownloadDocumentAttachmentRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApidownloadDocumentAttachment
     */
    documentId: string
    /**
     * Attachment UUID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApidownloadDocumentAttachment
     */
    attachmentId: string
}

export interface DocumentAttachmentsApiListDocumentAttachmentsRequest {
    /**
     * Specify document ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAttachmentsApilistDocumentAttachments
     */
    documentId: string
}

export class ObjectDocumentAttachmentsApi {
    private api: ObservableDocumentAttachmentsApi

    public constructor(configuration: Configuration, requestFactory?: DocumentAttachmentsApiRequestFactory, responseProcessor?: DocumentAttachmentsApiResponseProcessor) {
        this.api = new ObservableDocumentAttachmentsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Creates an attachment for a particular document from a file URL.  > ⏱️ PandaDoc downloads the file after it sends the response. > > If the download fails, PandaDoc does not add the attachment, and the > response does not show the error. For example, the download fails when > the URL redirects, the host does not respond, or the file is larger than > 50 MB. To make sure that PandaDoc added the attachment, list the document > attachments. 
     * Create Document Attachment
     * @param param the request object
     */
    public createDocumentAttachmentWithHttpInfo(param: DocumentAttachmentsApiCreateDocumentAttachmentRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentAttachmentResponse>> {
        return this.api.createDocumentAttachmentWithHttpInfo(param.documentId, param.documentAttachmentRequest,  options).toPromise();
    }

    /**
     * Creates an attachment for a particular document from a file URL.  > ⏱️ PandaDoc downloads the file after it sends the response. > > If the download fails, PandaDoc does not add the attachment, and the > response does not show the error. For example, the download fails when > the URL redirects, the host does not respond, or the file is larger than > 50 MB. To make sure that PandaDoc added the attachment, list the document > attachments. 
     * Create Document Attachment
     * @param param the request object
     */
    public createDocumentAttachment(param: DocumentAttachmentsApiCreateDocumentAttachmentRequest, options?: ConfigurationOptions): Promise<DocumentAttachmentResponse> {
        return this.api.createDocumentAttachment(param.documentId, param.documentAttachmentRequest,  options).toPromise();
    }

    /**
     * Creates an attachment for a particular document
     * Create Document Attachment From Upload
     * @param param the request object
     */
    public createDocumentAttachmentFromUploadWithHttpInfo(param: DocumentAttachmentsApiCreateDocumentAttachmentFromUploadRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentAttachmentResponse>> {
        return this.api.createDocumentAttachmentFromUploadWithHttpInfo(param.documentId, param.file, param.name,  options).toPromise();
    }

    /**
     * Creates an attachment for a particular document
     * Create Document Attachment From Upload
     * @param param the request object
     */
    public createDocumentAttachmentFromUpload(param: DocumentAttachmentsApiCreateDocumentAttachmentFromUploadRequest, options?: ConfigurationOptions): Promise<DocumentAttachmentResponse> {
        return this.api.createDocumentAttachmentFromUpload(param.documentId, param.file, param.name,  options).toPromise();
    }

    /**
     * Deletes an attachment from the document.
     * Delete Document Attachment
     * @param param the request object
     */
    public deleteDocumentAttachmentWithHttpInfo(param: DocumentAttachmentsApiDeleteDocumentAttachmentRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteDocumentAttachmentWithHttpInfo(param.documentId, param.attachmentId,  options).toPromise();
    }

    /**
     * Deletes an attachment from the document.
     * Delete Document Attachment
     * @param param the request object
     */
    public deleteDocumentAttachment(param: DocumentAttachmentsApiDeleteDocumentAttachmentRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteDocumentAttachment(param.documentId, param.attachmentId,  options).toPromise();
    }

    /**
     * Returns details of the specific document\'s attachment.
     * Get Document Attachment Details
     * @param param the request object
     */
    public detailsDocumentAttachmentWithHttpInfo(param: DocumentAttachmentsApiDetailsDocumentAttachmentRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentAttachmentResponse>> {
        return this.api.detailsDocumentAttachmentWithHttpInfo(param.documentId, param.attachmentId,  options).toPromise();
    }

    /**
     * Returns details of the specific document\'s attachment.
     * Get Document Attachment Details
     * @param param the request object
     */
    public detailsDocumentAttachment(param: DocumentAttachmentsApiDetailsDocumentAttachmentRequest, options?: ConfigurationOptions): Promise<DocumentAttachmentResponse> {
        return this.api.detailsDocumentAttachment(param.documentId, param.attachmentId,  options).toPromise();
    }

    /**
     * Download an attachment by ID.
     * Download Document Attachment
     * @param param the request object
     */
    public downloadDocumentAttachmentWithHttpInfo(param: DocumentAttachmentsApiDownloadDocumentAttachmentRequest, options?: ConfigurationOptions): Promise<HttpInfo<HttpFile>> {
        return this.api.downloadDocumentAttachmentWithHttpInfo(param.documentId, param.attachmentId,  options).toPromise();
    }

    /**
     * Download an attachment by ID.
     * Download Document Attachment
     * @param param the request object
     */
    public downloadDocumentAttachment(param: DocumentAttachmentsApiDownloadDocumentAttachmentRequest, options?: ConfigurationOptions): Promise<HttpFile> {
        return this.api.downloadDocumentAttachment(param.documentId, param.attachmentId,  options).toPromise();
    }

    /**
     * Returns a list of attachments associated with a specified document.
     * List Document Attachments
     * @param param the request object
     */
    public listDocumentAttachmentsWithHttpInfo(param: DocumentAttachmentsApiListDocumentAttachmentsRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<DocumentAttachmentResponse>>> {
        return this.api.listDocumentAttachmentsWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * Returns a list of attachments associated with a specified document.
     * List Document Attachments
     * @param param the request object
     */
    public listDocumentAttachments(param: DocumentAttachmentsApiListDocumentAttachmentsRequest, options?: ConfigurationOptions): Promise<Array<DocumentAttachmentResponse>> {
        return this.api.listDocumentAttachments(param.documentId,  options).toPromise();
    }

}

import { ObservableDocumentAuditTrailApi } from "./ObservableAPI";
import { DocumentAuditTrailApiRequestFactory, DocumentAuditTrailApiResponseProcessor} from "../apis/DocumentAuditTrailApi";

export interface DocumentAuditTrailApiListDocumentAuditTrailRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentAuditTrailApilistDocumentAuditTrail
     */
    documentId: string
    /**
     * Maximum number of items to return.
     * Minimum: 1
     * Maximum: 100
     * Defaults to: 20
     * @type number
     * @memberof DocumentAuditTrailApilistDocumentAuditTrail
     */
    limit?: number
    /**
     * Number of items to skip before starting to collect the result set.
     * Minimum: 0
     * Defaults to: 0
     * @type number
     * @memberof DocumentAuditTrailApilistDocumentAuditTrail
     */
    offset?: number
}

export class ObjectDocumentAuditTrailApi {
    private api: ObservableDocumentAuditTrailApi

    public constructor(configuration: Configuration, requestFactory?: DocumentAuditTrailApiRequestFactory, responseProcessor?: DocumentAuditTrailApiResponseProcessor) {
        this.api = new ObservableDocumentAuditTrailApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the full audit trail for a specified document. The audit trail includes detailed user actions such as sending, viewing, signing, and editing, along with metadata like timestamps, IP addresses, and user identity. This endpoint is accessible to authorized workspace administrators only. 
     * List Document Audit Trail
     * @param param the request object
     */
    public listDocumentAuditTrailWithHttpInfo(param: DocumentAuditTrailApiListDocumentAuditTrailRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentAuditTrailResponse>> {
        return this.api.listDocumentAuditTrailWithHttpInfo(param.documentId, param.limit, param.offset,  options).toPromise();
    }

    /**
     * Retrieves the full audit trail for a specified document. The audit trail includes detailed user actions such as sending, viewing, signing, and editing, along with metadata like timestamps, IP addresses, and user identity. This endpoint is accessible to authorized workspace administrators only. 
     * List Document Audit Trail
     * @param param the request object
     */
    public listDocumentAuditTrail(param: DocumentAuditTrailApiListDocumentAuditTrailRequest, options?: ConfigurationOptions): Promise<DocumentAuditTrailResponse> {
        return this.api.listDocumentAuditTrail(param.documentId, param.limit, param.offset,  options).toPromise();
    }

}

import { ObservableDocumentDownloadAndExportApi } from "./ObservableAPI";
import { DocumentDownloadAndExportApiRequestFactory, DocumentDownloadAndExportApiResponseProcessor} from "../apis/DocumentDownloadAndExportApi";

export interface DocumentDownloadAndExportApiCreateExportDocxTaskRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentDownloadAndExportApicreateExportDocxTask
     */
    documentId: string
}

export interface DocumentDownloadAndExportApiDetailsDocxExportTaskRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentDownloadAndExportApidetailsDocxExportTask
     */
    documentId: string
    /**
     * Specify Task id.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentDownloadAndExportApidetailsDocxExportTask
     */
    taskId: string
}

export interface DocumentDownloadAndExportApiDownloadDocumentRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentDownloadAndExportApidownloadDocument
     */
    documentId: string
    /**
     * HEX code (for example &#x60;#FF5733&#x60;).
     * Defaults to: undefined
     * @type string
     * @memberof DocumentDownloadAndExportApidownloadDocument
     */
    watermarkColor?: string
    /**
     * Font size of the watermark.
     * Defaults to: undefined
     * @type number
     * @memberof DocumentDownloadAndExportApidownloadDocument
     */
    watermarkFontSize?: number
    /**
     * In range 0.0-1.0
     * Defaults to: undefined
     * @type number
     * @memberof DocumentDownloadAndExportApidownloadDocument
     */
    watermarkOpacity?: number
    /**
     * Specify watermark text.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentDownloadAndExportApidownloadDocument
     */
    watermarkText?: string
    /**
     * Download document bundle as a zip-archive of separate PDFs (1 file per section).
     * Defaults to: false
     * @type boolean
     * @memberof DocumentDownloadAndExportApidownloadDocument
     */
    separateFiles?: boolean
}

export interface DocumentDownloadAndExportApiDownloadProtectedDocumentRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentDownloadAndExportApidownloadProtectedDocument
     */
    documentId: string
    /**
     * Download document bundle as a zip-archive of separate PDFs (1 file per section; when combined with &#x60;certificate&#x3D;single&#x60;, the archive also includes a separate consolidated certificate PDF). 
     * Defaults to: false
     * @type boolean
     * @memberof DocumentDownloadAndExportApidownloadProtectedDocument
     */
    separateFiles?: boolean
    /**
     * Select the certificate mode for the downloaded document. &#x60;per_section&#x60; includes a certificate after each section; &#x60;single&#x60; (beta) places one consolidated certificate at the end of the combined PDF, or as a separate certificate PDF (&#x60;certificate_{ref_number}.pdf&#x60;) alongside certificate-free section PDFs when &#x60;separate_files&#x3D;true&#x60;; &#x60;no_certificate&#x60; omits it. Workspace settings do not restrict the requested mode. If omitted, the document is downloaded with &#x60;per_section&#x60;. 
     * Defaults to: undefined
     * @type DocumentDownloadCertificateModeEnum
     * @memberof DocumentDownloadAndExportApidownloadProtectedDocument
     */
    certificate?: DocumentDownloadCertificateModeEnum
}

export class ObjectDocumentDownloadAndExportApi {
    private api: ObservableDocumentDownloadAndExportApi

    public constructor(configuration: Configuration, requestFactory?: DocumentDownloadAndExportApiRequestFactory, responseProcessor?: DocumentDownloadAndExportApiResponseProcessor) {
        this.api = new ObservableDocumentDownloadAndExportApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * > ⏱️ Export as DOCX is a non-blocking (asynchronous) operation > The document generation process may take some time. > With a successful request, you receive a response with task ID, status **created** and document id. After process completes, usually in a few minutes, the task status moves to the **done** state. > You can download documents up to 300 pages. For documents of 301+ pages, you will receive an error “400: The number of pages more then limit 300” 
     * [Beta] Create DOCX Export Task
     * @param param the request object
     */
    public createExportDocxTaskWithHttpInfo(param: DocumentDownloadAndExportApiCreateExportDocxTaskRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentDocxExport>> {
        return this.api.createExportDocxTaskWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * > ⏱️ Export as DOCX is a non-blocking (asynchronous) operation > The document generation process may take some time. > With a successful request, you receive a response with task ID, status **created** and document id. After process completes, usually in a few minutes, the task status moves to the **done** state. > You can download documents up to 300 pages. For documents of 301+ pages, you will receive an error “400: The number of pages more then limit 300” 
     * [Beta] Create DOCX Export Task
     * @param param the request object
     */
    public createExportDocxTask(param: DocumentDownloadAndExportApiCreateExportDocxTaskRequest, options?: ConfigurationOptions): Promise<DocumentDocxExport> {
        return this.api.createExportDocxTask(param.documentId,  options).toPromise();
    }

    /**
     * > 📘 This endpoint returns the current state of a DOCX export task for a document. > The endpoint supports downloading only multiple files if the document contains several sections. Downloading as a single file in this case is not possible. 
     * [Beta] Get DOCX Export Task
     * @param param the request object
     */
    public detailsDocxExportTaskWithHttpInfo(param: DocumentDownloadAndExportApiDetailsDocxExportTaskRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocxExportTaskResponse>> {
        return this.api.detailsDocxExportTaskWithHttpInfo(param.documentId, param.taskId,  options).toPromise();
    }

    /**
     * > 📘 This endpoint returns the current state of a DOCX export task for a document. > The endpoint supports downloading only multiple files if the document contains several sections. Downloading as a single file in this case is not possible. 
     * [Beta] Get DOCX Export Task
     * @param param the request object
     */
    public detailsDocxExportTask(param: DocumentDownloadAndExportApiDetailsDocxExportTaskRequest, options?: ConfigurationOptions): Promise<DocxExportTaskResponse> {
        return this.api.detailsDocxExportTask(param.documentId, param.taskId,  options).toPromise();
    }

    /**
     * Download documents as a PDF. > ❗️ Downloading completed and signed documents > > To download completed and signed documents, you should use the [Download Protected Document](https://developers.pandadoc.com/reference/download-protected-document) endpoint instead. See the [How to download a completed document](https://developers.pandadoc.com/docs/how-to-download-completed-document) guide for details. 
     * Download Document
     * @param param the request object
     */
    public downloadDocumentWithHttpInfo(param: DocumentDownloadAndExportApiDownloadDocumentRequest, options?: ConfigurationOptions): Promise<HttpInfo<HttpFile | void>> {
        return this.api.downloadDocumentWithHttpInfo(param.documentId, param.watermarkColor, param.watermarkFontSize, param.watermarkOpacity, param.watermarkText, param.separateFiles,  options).toPromise();
    }

    /**
     * Download documents as a PDF. > ❗️ Downloading completed and signed documents > > To download completed and signed documents, you should use the [Download Protected Document](https://developers.pandadoc.com/reference/download-protected-document) endpoint instead. See the [How to download a completed document](https://developers.pandadoc.com/docs/how-to-download-completed-document) guide for details. 
     * Download Document
     * @param param the request object
     */
    public downloadDocument(param: DocumentDownloadAndExportApiDownloadDocumentRequest, options?: ConfigurationOptions): Promise<HttpFile | void> {
        return this.api.downloadDocument(param.documentId, param.watermarkColor, param.watermarkFontSize, param.watermarkOpacity, param.watermarkText, param.separateFiles,  options).toPromise();
    }

    /**
     * Download a completed document as a verifiable PDF (Download Protected Document) > 🚧 Production key only >  > This endpoint only works with a Production key. You\'ll get a 401 Unauthorized error when trying to use a Sandbox key.  Download a signed PDF of a completed document 
     * Download Protected Document
     * @param param the request object
     */
    public downloadProtectedDocumentWithHttpInfo(param: DocumentDownloadAndExportApiDownloadProtectedDocumentRequest, options?: ConfigurationOptions): Promise<HttpInfo<HttpFile | void>> {
        return this.api.downloadProtectedDocumentWithHttpInfo(param.documentId, param.separateFiles, param.certificate,  options).toPromise();
    }

    /**
     * Download a completed document as a verifiable PDF (Download Protected Document) > 🚧 Production key only >  > This endpoint only works with a Production key. You\'ll get a 401 Unauthorized error when trying to use a Sandbox key.  Download a signed PDF of a completed document 
     * Download Protected Document
     * @param param the request object
     */
    public downloadProtectedDocument(param: DocumentDownloadAndExportApiDownloadProtectedDocumentRequest, options?: ConfigurationOptions): Promise<HttpFile | void> {
        return this.api.downloadProtectedDocument(param.documentId, param.separateFiles, param.certificate,  options).toPromise();
    }

}

import { ObservableDocumentEditingApi } from "./ObservableAPI";
import { DocumentEditingApiRequestFactory, DocumentEditingApiResponseProcessor} from "../apis/DocumentEditingApi";

export interface DocumentEditingApiAppendContentLibraryItemToDocumentRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentEditingApiappendContentLibraryItemToDocument
     */
    documentId: string
    /**
     * The Content Library Item to append and optional page renames. The &#x60;cli.id&#x60; points to the Content Library Item; each entry in &#x60;cli.pages&#x60; renames one of its pages in the document. 
     * @type DocumentAppendCLIDataRequest
     * @memberof DocumentEditingApiappendContentLibraryItemToDocument
     */
    documentAppendCLIDataRequest: DocumentAppendCLIDataRequest
}

export interface DocumentEditingApiCreateDocumentEditingSessionRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentEditingApicreateDocumentEditingSession
     */
    documentId: string
    /**
     * The user the editing session is created for. &#x60;email&#x60; is required; &#x60;lifetime&#x60; sets how long the returned E-Token stays valid, in seconds (60–86400, defaults to 3600). 
     * @type EditingSessionRequest
     * @memberof DocumentEditingApicreateDocumentEditingSession
     */
    editingSessionRequest: EditingSessionRequest
}

export interface DocumentEditingApiUpdateDocumentRequest {
    /**
     * Specify document ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentEditingApiupdateDocument
     */
    documentId: string
    /**
     * Document fields to update. Only the properties you send are changed — for example, send &#x60;texts&#x60; to update text blocks, or &#x60;fields&#x60; to update field values. 
     * @type DocumentUpdateRequest
     * @memberof DocumentEditingApiupdateDocument
     */
    documentUpdateRequest: DocumentUpdateRequest
}

export class ObjectDocumentEditingApi {
    private api: ObservableDocumentEditingApi

    public constructor(configuration: Configuration, requestFactory?: DocumentEditingApiRequestFactory, responseProcessor?: DocumentEditingApiResponseProcessor) {
        this.api = new ObservableDocumentEditingApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Appends a Content Library Item (CLI) to a document and provides a name mapping for its content blocks.
     * Append Content Library Item to a document
     * @param param the request object
     */
    public appendContentLibraryItemToDocumentWithHttpInfo(param: DocumentEditingApiAppendContentLibraryItemToDocumentRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentAppendCLIDataResponse>> {
        return this.api.appendContentLibraryItemToDocumentWithHttpInfo(param.documentId, param.documentAppendCLIDataRequest,  options).toPromise();
    }

    /**
     * Appends a Content Library Item (CLI) to a document and provides a name mapping for its content blocks.
     * Append Content Library Item to a document
     * @param param the request object
     */
    public appendContentLibraryItemToDocument(param: DocumentEditingApiAppendContentLibraryItemToDocumentRequest, options?: ConfigurationOptions): Promise<DocumentAppendCLIDataResponse> {
        return this.api.appendContentLibraryItemToDocument(param.documentId, param.documentAppendCLIDataRequest,  options).toPromise();
    }

    /**
     * Creates a new editing session for the Embedded Editor. The response includes an E-Token, which is required to open the document.  > 🚧 **Important:** The Embedded Editor can only open documents that have a `draft` status.  #### Limitations  - **Single Active Session per User-Document Pair**    Only one editing session can be active at a time for a specific user and document. Creating a new session for the same user-document pair will automatically invalidate the previous one.  - **Weekly Session Cap**    A maximum of **250** editing sessions can be created for a single document per week. Any attempt to exceed this limit will result in a `403 Forbidden` error. 
     * Create Document Editing Session 
     * @param param the request object
     */
    public createDocumentEditingSessionWithHttpInfo(param: DocumentEditingApiCreateDocumentEditingSessionRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentEditingSessionCreateResponse>> {
        return this.api.createDocumentEditingSessionWithHttpInfo(param.documentId, param.editingSessionRequest,  options).toPromise();
    }

    /**
     * Creates a new editing session for the Embedded Editor. The response includes an E-Token, which is required to open the document.  > 🚧 **Important:** The Embedded Editor can only open documents that have a `draft` status.  #### Limitations  - **Single Active Session per User-Document Pair**    Only one editing session can be active at a time for a specific user and document. Creating a new session for the same user-document pair will automatically invalidate the previous one.  - **Weekly Session Cap**    A maximum of **250** editing sessions can be created for a single document per week. Any attempt to exceed this limit will result in a `403 Forbidden` error. 
     * Create Document Editing Session 
     * @param param the request object
     */
    public createDocumentEditingSession(param: DocumentEditingApiCreateDocumentEditingSessionRequest, options?: ConfigurationOptions): Promise<DocumentEditingSessionCreateResponse> {
        return this.api.createDocumentEditingSession(param.documentId, param.editingSessionRequest,  options).toPromise();
    }

    /**
     * Use the PATCH method to update a PandaDoc document.  > 🚧 Document status >  > You can only update a document in the Draft status (`document.draft`).  >  > After creating a new document, it usually retains a `document.uploaded` status for 3-5 seconds while the document syncs across PandaDoc servers. When the document is available for further API calls, the document moves to the `document.draft` state. Use [Document Status](https://developers.pandadoc.com/reference/status-document) or Webhooks to check document status. 
     * Update Document
     * @param param the request object
     */
    public updateDocumentWithHttpInfo(param: DocumentEditingApiUpdateDocumentRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.updateDocumentWithHttpInfo(param.documentId, param.documentUpdateRequest,  options).toPromise();
    }

    /**
     * Use the PATCH method to update a PandaDoc document.  > 🚧 Document status >  > You can only update a document in the Draft status (`document.draft`).  >  > After creating a new document, it usually retains a `document.uploaded` status for 3-5 seconds while the document syncs across PandaDoc servers. When the document is available for further API calls, the document moves to the `document.draft` state. Use [Document Status](https://developers.pandadoc.com/reference/status-document) or Webhooks to check document status. 
     * Update Document
     * @param param the request object
     */
    public updateDocument(param: DocumentEditingApiUpdateDocumentRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.updateDocument(param.documentId, param.documentUpdateRequest,  options).toPromise();
    }

}

import { ObservableDocumentFieldsApi } from "./ObservableAPI";
import { DocumentFieldsApiRequestFactory, DocumentFieldsApiResponseProcessor} from "../apis/DocumentFieldsApi";

export interface DocumentFieldsApiCreateDocumentFieldsRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentFieldsApicreateDocumentFields
     */
    documentId: string
    /**
     * The fields to create, each with its type and page &#x60;layout&#x60;. Multiple fields can be created in one request; every field is created in the &#x60;absolute&#x60; placement. 
     * @type DocumentFieldsCreateRequest
     * @memberof DocumentFieldsApicreateDocumentFields
     */
    documentFieldsCreateRequest: DocumentFieldsCreateRequest
}

export interface DocumentFieldsApiListDocumentFieldsRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentFieldsApilistDocumentFields
     */
    documentId: string
    /**
     * Filter fields by how they are placed in the document. Defaults to &#x60;absolute&#x60;, which keeps the existing behavior. Use &#x60;all&#x60; to return every field in the document. 
     * Defaults to: undefined
     * @type DocumentFieldsPlacementFilterEnum
     * @memberof DocumentFieldsApilistDocumentFields
     */
    placement?: DocumentFieldsPlacementFilterEnum
}

export interface DocumentFieldsApiUpdateDocumentFieldsAssignmentRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentFieldsApiupdateDocumentFieldsAssignment
     */
    documentId: string
    /**
     * A list of field assignment operations to apply to the document.
     * @type DocumentFieldsAssignmentUpdateRequest
     * @memberof DocumentFieldsApiupdateDocumentFieldsAssignment
     */
    documentFieldsAssignmentUpdateRequest: DocumentFieldsAssignmentUpdateRequest
}

export class ObjectDocumentFieldsApi {
    private api: ObservableDocumentFieldsApi

    public constructor(configuration: Configuration, requestFactory?: DocumentFieldsApiRequestFactory, responseProcessor?: DocumentFieldsApiResponseProcessor) {
        this.api = new ObservableDocumentFieldsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Creates fields for a particular document. For CFR11-compliant workspaces (21 CFR Part 11),  signature fields must have a minimum size of 108×33.  Only fields positioned on a page can be created: `layout` is required, and created fields are returned with `placement` set to `absolute`. Inline fields returned by [List Document Fields](https://developers.pandadoc.com/reference/list-document-fields) are read-only and can\'t be created or copied with this endpoint. 
     * Create Document Fields
     * @param param the request object
     */
    public createDocumentFieldsWithHttpInfo(param: DocumentFieldsApiCreateDocumentFieldsRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentFieldsCreateResponse>> {
        return this.api.createDocumentFieldsWithHttpInfo(param.documentId, param.documentFieldsCreateRequest,  options).toPromise();
    }

    /**
     * Creates fields for a particular document. For CFR11-compliant workspaces (21 CFR Part 11),  signature fields must have a minimum size of 108×33.  Only fields positioned on a page can be created: `layout` is required, and created fields are returned with `placement` set to `absolute`. Inline fields returned by [List Document Fields](https://developers.pandadoc.com/reference/list-document-fields) are read-only and can\'t be created or copied with this endpoint. 
     * Create Document Fields
     * @param param the request object
     */
    public createDocumentFields(param: DocumentFieldsApiCreateDocumentFieldsRequest, options?: ConfigurationOptions): Promise<DocumentFieldsCreateResponse> {
        return this.api.createDocumentFields(param.documentId, param.documentFieldsCreateRequest,  options).toPromise();
    }

    /**
     * Return the list of fields for a particular document.  By default, only fields positioned on a page (`absolute` placement) are returned. Use the `placement` query parameter to also include fields placed inline in the document content.  Inline fields: - have `placement` set to `inline`; - don\'t include `layout`; - are read-only for [Create Document Fields](https://developers.pandadoc.com/reference/create-document-fields). You can\'t create inline fields through the API, but you can assign them to recipients with [Update Document Fields Assignment](https://developers.pandadoc.com/reference/update-document-fields-assignment). 
     * List Document Fields
     * @param param the request object
     */
    public listDocumentFieldsWithHttpInfo(param: DocumentFieldsApiListDocumentFieldsRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentFieldsListResponse>> {
        return this.api.listDocumentFieldsWithHttpInfo(param.documentId, param.placement,  options).toPromise();
    }

    /**
     * Return the list of fields for a particular document.  By default, only fields positioned on a page (`absolute` placement) are returned. Use the `placement` query parameter to also include fields placed inline in the document content.  Inline fields: - have `placement` set to `inline`; - don\'t include `layout`; - are read-only for [Create Document Fields](https://developers.pandadoc.com/reference/create-document-fields). You can\'t create inline fields through the API, but you can assign them to recipients with [Update Document Fields Assignment](https://developers.pandadoc.com/reference/update-document-fields-assignment). 
     * List Document Fields
     * @param param the request object
     */
    public listDocumentFields(param: DocumentFieldsApiListDocumentFieldsRequest, options?: ConfigurationOptions): Promise<DocumentFieldsListResponse> {
        return this.api.listDocumentFields(param.documentId, param.placement,  options).toPromise();
    }

    /**
     * Assign, reassign, or unassign document fields to recipients. Supports bulk operations by accepting multiple field assignment items in a single request.  > 🚧 Before you start > > - The document must be in the \'Draft\' (`document.draft`) status. > - You must have the \'Can Edit Document\' permission. 
     * Update Document Fields Assignment
     * @param param the request object
     */
    public updateDocumentFieldsAssignmentWithHttpInfo(param: DocumentFieldsApiUpdateDocumentFieldsAssignmentRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.updateDocumentFieldsAssignmentWithHttpInfo(param.documentId, param.documentFieldsAssignmentUpdateRequest,  options).toPromise();
    }

    /**
     * Assign, reassign, or unassign document fields to recipients. Supports bulk operations by accepting multiple field assignment items in a single request.  > 🚧 Before you start > > - The document must be in the \'Draft\' (`document.draft`) status. > - You must have the \'Can Edit Document\' permission. 
     * Update Document Fields Assignment
     * @param param the request object
     */
    public updateDocumentFieldsAssignment(param: DocumentFieldsApiUpdateDocumentFieldsAssignmentRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.updateDocumentFieldsAssignment(param.documentId, param.documentFieldsAssignmentUpdateRequest,  options).toPromise();
    }

}

import { ObservableDocumentFoldersApi } from "./ObservableAPI";
import { DocumentFoldersApiRequestFactory, DocumentFoldersApiResponseProcessor} from "../apis/DocumentFoldersApi";

export interface DocumentFoldersApiCreateDocumentFolderRequest {
    /**
     * The folder to create.
     * @type DocumentsFolderCreateRequest
     * @memberof DocumentFoldersApicreateDocumentFolder
     */
    documentsFolderCreateRequest: DocumentsFolderCreateRequest
}

export interface DocumentFoldersApiListDocumentFoldersRequest {
    /**
     * The UUID of the folder containing folders. To list the folders located in the root folder, remove this parameter in the request.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentFoldersApilistDocumentFolders
     */
    parentUuid?: string
    /**
     * Specify how many items to return per page. Default is 50, maximum is 100. 
     * Minimum: 1
     * Maximum: 100
     * Defaults to: 50
     * @type number
     * @memberof DocumentFoldersApilistDocumentFolders
     */
    count?: number
    /**
     * Specify which page of the dataset to return. 
     * Minimum: 1
     * Defaults to: undefined
     * @type number
     * @memberof DocumentFoldersApilistDocumentFolders
     */
    page?: number
}

export interface DocumentFoldersApiMoveDocumentToFolderRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentFoldersApimoveDocumentToFolder
     */
    documentId: string
    /**
     * Specify folder ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentFoldersApimoveDocumentToFolder
     */
    folderId: string
}

export interface DocumentFoldersApiUpdateDocumentFolderRequest {
    /**
     * The UUID of the folder that you are renaming. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentFoldersApiupdateDocumentFolder
     */
    folderId: string
    /**
     * The new folder name.
     * @type DocumentsFolderUpdateRequest
     * @memberof DocumentFoldersApiupdateDocumentFolder
     */
    documentsFolderUpdateRequest: DocumentsFolderUpdateRequest
}

export class ObjectDocumentFoldersApi {
    private api: ObservableDocumentFoldersApi

    public constructor(configuration: Configuration, requestFactory?: DocumentFoldersApiRequestFactory, responseProcessor?: DocumentFoldersApiResponseProcessor) {
        this.api = new ObservableDocumentFoldersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new folder to store your documents.  For the full list of folder operations and their limitations, see [Organize Documents and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * Create Document Folder
     * @param param the request object
     */
    public createDocumentFolderWithHttpInfo(param: DocumentFoldersApiCreateDocumentFolderRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentsFolderCreateResponse>> {
        return this.api.createDocumentFolderWithHttpInfo(param.documentsFolderCreateRequest,  options).toPromise();
    }

    /**
     * Create a new folder to store your documents.  For the full list of folder operations and their limitations, see [Organize Documents and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * Create Document Folder
     * @param param the request object
     */
    public createDocumentFolder(param: DocumentFoldersApiCreateDocumentFolderRequest, options?: ConfigurationOptions): Promise<DocumentsFolderCreateResponse> {
        return this.api.createDocumentFolder(param.documentsFolderCreateRequest,  options).toPromise();
    }

    /**
     * Get the list of folders which contain Documents in your account.  > 📘  >  > The root folder is not listed in the response.  For the full list of folder operations and their limitations, see [Organize Documents and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * List Document Folders
     * @param param the request object
     */
    public listDocumentFoldersWithHttpInfo(param: DocumentFoldersApiListDocumentFoldersRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<DocumentsFolderListResponse>> {
        return this.api.listDocumentFoldersWithHttpInfo(param.parentUuid, param.count, param.page,  options).toPromise();
    }

    /**
     * Get the list of folders which contain Documents in your account.  > 📘  >  > The root folder is not listed in the response.  For the full list of folder operations and their limitations, see [Organize Documents and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * List Document Folders
     * @param param the request object
     */
    public listDocumentFolders(param: DocumentFoldersApiListDocumentFoldersRequest = {}, options?: ConfigurationOptions): Promise<DocumentsFolderListResponse> {
        return this.api.listDocumentFolders(param.parentUuid, param.count, param.page,  options).toPromise();
    }

    /**
     * This operation allows you to move a document to a folder by specifying the document ID and folder ID.
     * Move Document to Folder
     * @param param the request object
     */
    public moveDocumentToFolderWithHttpInfo(param: DocumentFoldersApiMoveDocumentToFolderRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.moveDocumentToFolderWithHttpInfo(param.documentId, param.folderId,  options).toPromise();
    }

    /**
     * This operation allows you to move a document to a folder by specifying the document ID and folder ID.
     * Move Document to Folder
     * @param param the request object
     */
    public moveDocumentToFolder(param: DocumentFoldersApiMoveDocumentToFolderRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.moveDocumentToFolder(param.documentId, param.folderId,  options).toPromise();
    }

    /**
     * Rename Documents Folder.  For the full list of folder operations and their limitations, see [Organize Documents and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * Update Document Folder
     * @param param the request object
     */
    public updateDocumentFolderWithHttpInfo(param: DocumentFoldersApiUpdateDocumentFolderRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentsFolderUpdateResponse>> {
        return this.api.updateDocumentFolderWithHttpInfo(param.folderId, param.documentsFolderUpdateRequest,  options).toPromise();
    }

    /**
     * Rename Documents Folder.  For the full list of folder operations and their limitations, see [Organize Documents and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * Update Document Folder
     * @param param the request object
     */
    public updateDocumentFolder(param: DocumentFoldersApiUpdateDocumentFolderRequest, options?: ConfigurationOptions): Promise<DocumentsFolderUpdateResponse> {
        return this.api.updateDocumentFolder(param.folderId, param.documentsFolderUpdateRequest,  options).toPromise();
    }

}

import { ObservableDocumentLinkToCRMApi } from "./ObservableAPI";
import { DocumentLinkToCRMApiRequestFactory, DocumentLinkToCRMApiResponseProcessor} from "../apis/DocumentLinkToCRMApi";

export interface DocumentLinkToCRMApiCreateDocumentLinkedObjectRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentLinkToCRMApicreateDocumentLinkedObject
     */
    documentId: string
    /**
     * The CRM record to link the document to: the integration &#x60;provider&#x60;, the &#x60;entity_type&#x60;, and the &#x60;entity_id&#x60; of the record in that external system. 
     * @type LinkedObjectCreateRequest
     * @memberof DocumentLinkToCRMApicreateDocumentLinkedObject
     */
    linkedObjectCreateRequest: LinkedObjectCreateRequest
}

export interface DocumentLinkToCRMApiDeleteDocumentLinkedObjectRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentLinkToCRMApideleteDocumentLinkedObject
     */
    documentId: string
    /**
     * Specify linked object ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentLinkToCRMApideleteDocumentLinkedObject
     */
    linkedObjectId: string
}

export interface DocumentLinkToCRMApiListDocumentLinkedObjectsRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentLinkToCRMApilistDocumentLinkedObjects
     */
    documentId: string
}

export interface DocumentLinkToCRMApiListDocumentsByLinkedObjectRequest {
    /**
     * You can get entity id from your integration, for example, from a url of a HubSpot deal.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentLinkToCRMApilistDocumentsByLinkedObject
     */
    entityId: string
    /**
     * See the available entity types: https://developers.pandadoc.com/reference/link-service#examples-of-the-most-popular-crms 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentLinkToCRMApilistDocumentsByLinkedObject
     */
    entityType: string
    /**
     * See the available providers: https://developers.pandadoc.com/reference/link-service#examples-of-the-most-popular-crms 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentLinkToCRMApilistDocumentsByLinkedObject
     */
    provider: string
    /**
     * Defines the sorting of the result. Use a &#x60;-&#x60; prefix for descending order (e.g., &#x60;-date_created&#x60;). 
     * Defaults to: &#39;-date_created&#39;
     * @type string
     * @memberof DocumentLinkToCRMApilistDocumentsByLinkedObject
     */
    orderBy?: string
    /**
     * Filters documents by the workspace memberships that own them. Pass one entry per membership ID; repeated values are combined with OR. 
     * Defaults to: undefined
     * @type Array&lt;string&gt;
     * @memberof DocumentLinkToCRMApilistDocumentsByLinkedObject
     */
    ownerIds?: Array<string>
}

export interface DocumentLinkToCRMApiRefreshDocumentLinkedObjectRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentLinkToCRMApirefreshDocumentLinkedObject
     */
    documentId: string
    /**
     * Specify linked object ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentLinkToCRMApirefreshDocumentLinkedObject
     */
    linkedObjectId: string
}

export class ObjectDocumentLinkToCRMApi {
    private api: ObservableDocumentLinkToCRMApi

    public constructor(configuration: Configuration, requestFactory?: DocumentLinkToCRMApiRequestFactory, responseProcessor?: DocumentLinkToCRMApiResponseProcessor) {
        this.api = new ObservableDocumentLinkToCRMApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a linked object in the document.  > 🚧  >  > You can only link each document to each CRM once. This ensures the consistent functionality of the [two-way CRM sync](https://support.pandadoc.com/en/articles/9714877-hubspot-crm#h_3a3344e8-2a6e-4fd8-86be-0da8c121e4ac). >  > You can, however, link one document to several external systems. 
     * Create Document Linked Object
     * @param param the request object
     */
    public createDocumentLinkedObjectWithHttpInfo(param: DocumentLinkToCRMApiCreateDocumentLinkedObjectRequest, options?: ConfigurationOptions): Promise<HttpInfo<LinkedObjectCreateResponse>> {
        return this.api.createDocumentLinkedObjectWithHttpInfo(param.documentId, param.linkedObjectCreateRequest,  options).toPromise();
    }

    /**
     * Create a linked object in the document.  > 🚧  >  > You can only link each document to each CRM once. This ensures the consistent functionality of the [two-way CRM sync](https://support.pandadoc.com/en/articles/9714877-hubspot-crm#h_3a3344e8-2a6e-4fd8-86be-0da8c121e4ac). >  > You can, however, link one document to several external systems. 
     * Create Document Linked Object
     * @param param the request object
     */
    public createDocumentLinkedObject(param: DocumentLinkToCRMApiCreateDocumentLinkedObjectRequest, options?: ConfigurationOptions): Promise<LinkedObjectCreateResponse> {
        return this.api.createDocumentLinkedObject(param.documentId, param.linkedObjectCreateRequest,  options).toPromise();
    }

    /**
     * Delete a linked object associated with a document.
     * Delete Document Linked Object
     * @param param the request object
     */
    public deleteDocumentLinkedObjectWithHttpInfo(param: DocumentLinkToCRMApiDeleteDocumentLinkedObjectRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteDocumentLinkedObjectWithHttpInfo(param.documentId, param.linkedObjectId,  options).toPromise();
    }

    /**
     * Delete a linked object associated with a document.
     * Delete Document Linked Object
     * @param param the request object
     */
    public deleteDocumentLinkedObject(param: DocumentLinkToCRMApiDeleteDocumentLinkedObjectRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteDocumentLinkedObject(param.documentId, param.linkedObjectId,  options).toPromise();
    }

    /**
     * Get a list of linked objects for the document. 
     * List Document Linked Objects
     * @param param the request object
     */
    public listDocumentLinkedObjectsWithHttpInfo(param: DocumentLinkToCRMApiListDocumentLinkedObjectsRequest, options?: ConfigurationOptions): Promise<HttpInfo<LinkedObjectListResponse>> {
        return this.api.listDocumentLinkedObjectsWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * Get a list of linked objects for the document. 
     * List Document Linked Objects
     * @param param the request object
     */
    public listDocumentLinkedObjects(param: DocumentLinkToCRMApiListDocumentLinkedObjectsRequest, options?: ConfigurationOptions): Promise<LinkedObjectListResponse> {
        return this.api.listDocumentLinkedObjects(param.documentId,  options).toPromise();
    }

    /**
     * Get a list of documents connected to a linked object - an entity from an integration.
     * List Documents by Linked Object
     * @param param the request object
     */
    public listDocumentsByLinkedObjectWithHttpInfo(param: DocumentLinkToCRMApiListDocumentsByLinkedObjectRequest, options?: ConfigurationOptions): Promise<HttpInfo<Array<LinkedObjectDocumentItem>>> {
        return this.api.listDocumentsByLinkedObjectWithHttpInfo(param.entityId, param.entityType, param.provider, param.orderBy, param.ownerIds,  options).toPromise();
    }

    /**
     * Get a list of documents connected to a linked object - an entity from an integration.
     * List Documents by Linked Object
     * @param param the request object
     */
    public listDocumentsByLinkedObject(param: DocumentLinkToCRMApiListDocumentsByLinkedObjectRequest, options?: ConfigurationOptions): Promise<Array<LinkedObjectDocumentItem>> {
        return this.api.listDocumentsByLinkedObject(param.entityId, param.entityType, param.provider, param.orderBy, param.ownerIds,  options).toPromise();
    }

    /**
     * Pull the latest data from a CRM object linked to the document. This is the same as clicking **Refresh** in the document editor.  The refresh updates the document\'s variables and merge fields with data from the linked CRM object. For HubSpot, Pipedrive, and Salesforce, it also pulls the object\'s line items into quote blocks and pricing tables, and applies the template\'s Merge Rules to them.  Use [List Linked Objects](https://developers.pandadoc.com/reference/list-document-linked-objects) to get the `linked_object_id`, or [Create Linked Object](https://developers.pandadoc.com/reference/create-document-linked-object) to link one first.  > 🚧 Requirements > > - The document must be in the `document.draft` status. Otherwise, the endpoint returns `403`. > - The API user must be able to edit the document\'s content. > - Only one refresh can run on a document at a time. A second request returns `409` until the first one finishes.  > 📘 If the refresh can\'t fetch line items from a CRM that supports them, the endpoint returns `502` with the `products_fetch_error` code. Variables and merge fields may already be updated. Retry the request. 
     * Refresh Document from Linked Object
     * @param param the request object
     */
    public refreshDocumentLinkedObjectWithHttpInfo(param: DocumentLinkToCRMApiRefreshDocumentLinkedObjectRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.refreshDocumentLinkedObjectWithHttpInfo(param.documentId, param.linkedObjectId,  options).toPromise();
    }

    /**
     * Pull the latest data from a CRM object linked to the document. This is the same as clicking **Refresh** in the document editor.  The refresh updates the document\'s variables and merge fields with data from the linked CRM object. For HubSpot, Pipedrive, and Salesforce, it also pulls the object\'s line items into quote blocks and pricing tables, and applies the template\'s Merge Rules to them.  Use [List Linked Objects](https://developers.pandadoc.com/reference/list-document-linked-objects) to get the `linked_object_id`, or [Create Linked Object](https://developers.pandadoc.com/reference/create-document-linked-object) to link one first.  > 🚧 Requirements > > - The document must be in the `document.draft` status. Otherwise, the endpoint returns `403`. > - The API user must be able to edit the document\'s content. > - Only one refresh can run on a document at a time. A second request returns `409` until the first one finishes.  > 📘 If the refresh can\'t fetch line items from a CRM that supports them, the endpoint returns `502` with the `products_fetch_error` code. Variables and merge fields may already be updated. Retry the request. 
     * Refresh Document from Linked Object
     * @param param the request object
     */
    public refreshDocumentLinkedObject(param: DocumentLinkToCRMApiRefreshDocumentLinkedObjectRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.refreshDocumentLinkedObject(param.documentId, param.linkedObjectId,  options).toPromise();
    }

}

import { ObservableDocumentOwnershipApi } from "./ObservableAPI";
import { DocumentOwnershipApiRequestFactory, DocumentOwnershipApiResponseProcessor} from "../apis/DocumentOwnershipApi";

export interface DocumentOwnershipApiTransferAllDocumentsOwnershipRequest {
    /**
     * The bulk ownership transfer to perform: &#x60;from_membership_id&#x60; and &#x60;to_membership_id&#x60; identify the current and the new owner. Set &#x60;silent&#x60; to &#x60;true&#x60; to skip the ownership-transfer notifications. 
     * @type DocumentTransferAllOwnershipRequest
     * @memberof DocumentOwnershipApitransferAllDocumentsOwnership
     */
    documentTransferAllOwnershipRequest: DocumentTransferAllOwnershipRequest
}

export interface DocumentOwnershipApiTransferDocumentOwnershipRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentOwnershipApitransferDocumentOwnership
     */
    documentId: string
    /**
     * The new owner of the document. Send the &#x60;membership_id&#x60; of the workspace member who should become the owner; set &#x60;silent&#x60; to &#x60;true&#x60; to skip the ownership-transfer notifications. 
     * @type DocumentTransferOwnershipRequest
     * @memberof DocumentOwnershipApitransferDocumentOwnership
     */
    documentTransferOwnershipRequest: DocumentTransferOwnershipRequest
}

export class ObjectDocumentOwnershipApi {
    private api: ObservableDocumentOwnershipApi

    public constructor(configuration: Configuration, requestFactory?: DocumentOwnershipApiRequestFactory, responseProcessor?: DocumentOwnershipApiResponseProcessor) {
        this.api = new ObservableDocumentOwnershipApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This method transfers ownership of all documents from one member to another. 
     * Transfer All Documents Ownership
     * @param param the request object
     */
    public transferAllDocumentsOwnershipWithHttpInfo(param: DocumentOwnershipApiTransferAllDocumentsOwnershipRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.transferAllDocumentsOwnershipWithHttpInfo(param.documentTransferAllOwnershipRequest,  options).toPromise();
    }

    /**
     * This method transfers ownership of all documents from one member to another. 
     * Transfer All Documents Ownership
     * @param param the request object
     */
    public transferAllDocumentsOwnership(param: DocumentOwnershipApiTransferAllDocumentsOwnershipRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.transferAllDocumentsOwnership(param.documentTransferAllOwnershipRequest,  options).toPromise();
    }

    /**
     * This operation allows transferring the ownership of a document to another user by specifying the document ID and membership ID.
     * Transfer Document Ownership
     * @param param the request object
     */
    public transferDocumentOwnershipWithHttpInfo(param: DocumentOwnershipApiTransferDocumentOwnershipRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.transferDocumentOwnershipWithHttpInfo(param.documentId, param.documentTransferOwnershipRequest,  options).toPromise();
    }

    /**
     * This operation allows transferring the ownership of a document to another user by specifying the document ID and membership ID.
     * Transfer Document Ownership
     * @param param the request object
     */
    public transferDocumentOwnership(param: DocumentOwnershipApiTransferDocumentOwnershipRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.transferDocumentOwnership(param.documentId, param.documentTransferOwnershipRequest,  options).toPromise();
    }

}

import { ObservableDocumentRecipientsApi } from "./ObservableAPI";
import { DocumentRecipientsApiRequestFactory, DocumentRecipientsApiResponseProcessor} from "../apis/DocumentRecipientsApi";

export interface DocumentRecipientsApiCreateDocumentRecipientRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRecipientsApicreateDocumentRecipient
     */
    documentId: string
    /**
     * The existing contact or contact group to add as a CC recipient: its &#x60;id&#x60; and the &#x60;kind&#x60; (&#x60;contact&#x60; or &#x60;contact_group&#x60;) that the ID refers to. 
     * @type DocumentRecipientCreateRequest
     * @memberof DocumentRecipientsApicreateDocumentRecipient
     */
    documentRecipientCreateRequest: DocumentRecipientCreateRequest
}

export interface DocumentRecipientsApiDeleteDocumentRecipientRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRecipientsApideleteDocumentRecipient
     */
    documentId: string
    /**
     * Recipient UUID
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRecipientsApideleteDocumentRecipient
     */
    recipientId: string
}

export interface DocumentRecipientsApiReassignDocumentRecipientRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRecipientsApireassignDocumentRecipient
     */
    documentId: string
    /**
     * Recipient UUID
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRecipientsApireassignDocumentRecipient
     */
    recipientId: string
    /**
     * The replacement signer: an existing contact or contact group, identified by its &#x60;id&#x60; and the &#x60;kind&#x60; (&#x60;contact&#x60; or &#x60;contact_group&#x60;) that the ID refers to. 
     * @type DocumentRecipientCreateRequest
     * @memberof DocumentRecipientsApireassignDocumentRecipient
     */
    documentRecipientCreateRequest: DocumentRecipientCreateRequest
}

export interface DocumentRecipientsApiUpdateDocumentRecipientRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRecipientsApiupdateDocumentRecipient
     */
    documentId: string
    /**
     * Recipient UUID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRecipientsApiupdateDocumentRecipient
     */
    recipientId: string
    /**
     * The recipient details to change. For an individual recipient send contact fields such as &#x60;first_name&#x60;, &#x60;last_name&#x60;, &#x60;email&#x60;, &#x60;phone&#x60;, or &#x60;company&#x60;; for a recipient group send &#x60;name&#x60; and/or the full &#x60;members&#x60; list. Only the properties you send are updated. 
     * @type DocumentRecipientUpdateRequest
     * @memberof DocumentRecipientsApiupdateDocumentRecipient
     */
    documentRecipientUpdateRequest: DocumentRecipientUpdateRequest
}

export class ObjectDocumentRecipientsApi {
    private api: ObservableDocumentRecipientsApi

    public constructor(configuration: Configuration, requestFactory?: DocumentRecipientsApiRequestFactory, responseProcessor?: DocumentRecipientsApiResponseProcessor) {
        this.api = new ObservableDocumentRecipientsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Add a CC recipient to a document.  > 🚧 Before you start >  > To add a CC recipient, please ensure that: >  > - You have the \'Can Manage Recipients\' permission. > - This recipient is already created in your contacts. If not, add them using the [Create Contact](https://developers.pandadoc.com/reference/create-contact) endpoint.  To add a new CC recipient to a document, two parameters must be included in the request body:  - `kind`: Set this parameter to `contact` to specify an individual contact, or `contact_group` to specify a contact group. - `id`:  Input the ID of the desired contact (for `kind: contact`) or contact group (for `kind: contact_group`).  To retrieve the contact\'s ID, use the [List Contacts](https://developers.pandadoc.com/reference/list-contacts) endpoint to access a list of all contacts, and then locate the desired contact by searching using the name or email address within the returned list.  ### Document status  You can add CC recipients in any document status except for the \'Expired\' (`document.voided`) and \'Declined\' (`document.declined`).  > 📘 Email notification to access the document >  > **Note**: When a document is in one of the following statuses: \'Sent\' (`document.sent`), \'Viewed\' (`document.viewed`), \'Completed\' (`document.completed`), \'Waiting for Payment\' (`document.waiting_pay`), or \'Paid\' (`document.paid`), any added CC recipient will receive an instant notification at their email address, allowing them access to the document. 
     * Add Document Recipient
     * @param param the request object
     */
    public createDocumentRecipientWithHttpInfo(param: DocumentRecipientsApiCreateDocumentRecipientRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentRecipientResponse>> {
        return this.api.createDocumentRecipientWithHttpInfo(param.documentId, param.documentRecipientCreateRequest,  options).toPromise();
    }

    /**
     * Add a CC recipient to a document.  > 🚧 Before you start >  > To add a CC recipient, please ensure that: >  > - You have the \'Can Manage Recipients\' permission. > - This recipient is already created in your contacts. If not, add them using the [Create Contact](https://developers.pandadoc.com/reference/create-contact) endpoint.  To add a new CC recipient to a document, two parameters must be included in the request body:  - `kind`: Set this parameter to `contact` to specify an individual contact, or `contact_group` to specify a contact group. - `id`:  Input the ID of the desired contact (for `kind: contact`) or contact group (for `kind: contact_group`).  To retrieve the contact\'s ID, use the [List Contacts](https://developers.pandadoc.com/reference/list-contacts) endpoint to access a list of all contacts, and then locate the desired contact by searching using the name or email address within the returned list.  ### Document status  You can add CC recipients in any document status except for the \'Expired\' (`document.voided`) and \'Declined\' (`document.declined`).  > 📘 Email notification to access the document >  > **Note**: When a document is in one of the following statuses: \'Sent\' (`document.sent`), \'Viewed\' (`document.viewed`), \'Completed\' (`document.completed`), \'Waiting for Payment\' (`document.waiting_pay`), or \'Paid\' (`document.paid`), any added CC recipient will receive an instant notification at their email address, allowing them access to the document. 
     * Add Document Recipient
     * @param param the request object
     */
    public createDocumentRecipient(param: DocumentRecipientsApiCreateDocumentRecipientRequest, options?: ConfigurationOptions): Promise<DocumentRecipientResponse> {
        return this.api.createDocumentRecipient(param.documentId, param.documentRecipientCreateRequest,  options).toPromise();
    }

    /**
     * Remove a recipient from a document.  > 🚧 Before you start >  > Please ensure that you have the \'Can Manage Recipients\' permission.  To remove a recipient from a document, you must specify their ID in the path parameter (note that this is different from their contact\'s ID). The recipient\'s ID can be retrieved via the [Document Details](https://developers.pandadoc.com/reference/details-document) endpoint.  ### Document status  - Removing a signer is only possible when the document is in the \'Draft\' (`document.draft`) status and this action will unassign all fields associated with that signer. - Removing a CC recipient is allowed in any document status except for the \'Expired\' (`document.voided`) and \'Declined\' (`document.declined`). If a CC recipient is removed, their access will be revoked. 
     * Delete Document Recipient
     * @param param the request object
     */
    public deleteDocumentRecipientWithHttpInfo(param: DocumentRecipientsApiDeleteDocumentRecipientRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteDocumentRecipientWithHttpInfo(param.documentId, param.recipientId,  options).toPromise();
    }

    /**
     * Remove a recipient from a document.  > 🚧 Before you start >  > Please ensure that you have the \'Can Manage Recipients\' permission.  To remove a recipient from a document, you must specify their ID in the path parameter (note that this is different from their contact\'s ID). The recipient\'s ID can be retrieved via the [Document Details](https://developers.pandadoc.com/reference/details-document) endpoint.  ### Document status  - Removing a signer is only possible when the document is in the \'Draft\' (`document.draft`) status and this action will unassign all fields associated with that signer. - Removing a CC recipient is allowed in any document status except for the \'Expired\' (`document.voided`) and \'Declined\' (`document.declined`). If a CC recipient is removed, their access will be revoked. 
     * Delete Document Recipient
     * @param param the request object
     */
    public deleteDocumentRecipient(param: DocumentRecipientsApiDeleteDocumentRecipientRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteDocumentRecipient(param.documentId, param.recipientId,  options).toPromise();
    }

    /**
     * Reassign fields to another signer.  > 🚧 Before you start >  > To change a signer in a document, please ensure that: >  > - You have the \'Can Manage Recipients\' permission. > - New signer is already created in your contacts. If not, add them using the [Create Contact](https://developers.pandadoc.com/reference/create-contact) endpoint.  You can reassign fields to another signer before the original signer has signed the document. You can choose any person except those recipients who have already signed the document.  The endpoint path includes the `recipient_id` of the original signer and the request body must include the following two parameters:  - `kind`: Set this parameter to `contact` to specify an individual contact, or `contact_group` to specify a contact group. - `id`: Input the ID of the contact (for `kind: contact`) or contact group (for `kind: contact_group`) you want to use as a replacement for the original signer.  To retrieve the contact\'s ID, use the [List Contacts](https://developers.pandadoc.com/reference/list-contacts) endpoint to access a list of all contacts, and then locate the desired contact by searching using the name or email address within the returned list.  Once you execute the call to change the signer, the original signer will be entirely removed from the document. If you wish to retain the original signer as a CC recipient, you can re-add them using the [Add CC Recipient](https://developers.pandadoc.com/reference/add-new-recipient-cc) endpoint.  > 🚧 Pre-filled fields >  > If you change the signer in a document that has already been sent, the signer\'s pre-filled fields will be completely reset. In the \'Draft\' (`document.draft`) status, pre-filled fields will remain. 
     * Reassign Document Recipient
     * @param param the request object
     */
    public reassignDocumentRecipientWithHttpInfo(param: DocumentRecipientsApiReassignDocumentRecipientRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentRecipientResponse>> {
        return this.api.reassignDocumentRecipientWithHttpInfo(param.documentId, param.recipientId, param.documentRecipientCreateRequest,  options).toPromise();
    }

    /**
     * Reassign fields to another signer.  > 🚧 Before you start >  > To change a signer in a document, please ensure that: >  > - You have the \'Can Manage Recipients\' permission. > - New signer is already created in your contacts. If not, add them using the [Create Contact](https://developers.pandadoc.com/reference/create-contact) endpoint.  You can reassign fields to another signer before the original signer has signed the document. You can choose any person except those recipients who have already signed the document.  The endpoint path includes the `recipient_id` of the original signer and the request body must include the following two parameters:  - `kind`: Set this parameter to `contact` to specify an individual contact, or `contact_group` to specify a contact group. - `id`: Input the ID of the contact (for `kind: contact`) or contact group (for `kind: contact_group`) you want to use as a replacement for the original signer.  To retrieve the contact\'s ID, use the [List Contacts](https://developers.pandadoc.com/reference/list-contacts) endpoint to access a list of all contacts, and then locate the desired contact by searching using the name or email address within the returned list.  Once you execute the call to change the signer, the original signer will be entirely removed from the document. If you wish to retain the original signer as a CC recipient, you can re-add them using the [Add CC Recipient](https://developers.pandadoc.com/reference/add-new-recipient-cc) endpoint.  > 🚧 Pre-filled fields >  > If you change the signer in a document that has already been sent, the signer\'s pre-filled fields will be completely reset. In the \'Draft\' (`document.draft`) status, pre-filled fields will remain. 
     * Reassign Document Recipient
     * @param param the request object
     */
    public reassignDocumentRecipient(param: DocumentRecipientsApiReassignDocumentRecipientRequest, options?: ConfigurationOptions): Promise<DocumentRecipientResponse> {
        return this.api.reassignDocumentRecipient(param.documentId, param.recipientId, param.documentRecipientCreateRequest,  options).toPromise();
    }

    /**
     * Modify a recipient\'s personal details, or update a recipient group\'s name and members.  > 🚧 Before you start >  > To edit a recipient, please ensure that you have the \'Can Edit Document\' permission.  Use this endpoint to easily fix typos in a recipient\'s name or email, or to change any other recipient information in a sent document.   ### Editing a recipient group  When the `recipient_id` points to a recipient group, you can rename the group and/or change its members:  - Send `name` to rename the group. - Send `members` to replace the group\'s membership. The list you send becomes the group\'s new full membership: members you omit are removed, and new entries are added. Members are matched by `email`; for a retained member, only the contact fields you include (`first_name`, `last_name`) are updated, and omitted fields keep their existing values. - At least one of `name` or `members` must be provided, and `members` (when sent) must contain at least one member.  On a sent document, newly added members are notified and receive their access link, while removed members lose access.  Both individual recipient and recipient group edits return `204 No Content`.  > 📘 Please note that changes made to a recipient within a document will also update their `Contact` information. However, these changes will not update information about this recipient in other documents where they have already been added.  ### Document status  - You can edit a signer in the following document statuses:   - \'Draft\' (`document.draft`),   - \'Waiting Approval\' (`document.waiting_approval`),   - \'Approved\' (`document.approved`),   - \'Rejected\' (`document.rejected`),   - \'Sent\' (`document.sent`),   - \'Viewed\' (`document.viewed`), but only until they have signed the document. - You can edit a CC recipient in any document status **except**:   - \'Expired\' (`document.voided`),   - \'Declined\' (`document.declined`).  > 📘 Updating a recipient\'s email after sending a document >  > **Note**: If you update a recipient\'s email address after sending a document, they will receive an instant notification at the new email address, allowing them access to the document. Access via the previous email will be revoked.  ### Restrictions for updating a recipient\'s email  - You cannot change emails of PandaDoc users. - You cannot use the email addresses of existing contacts. If you need to use an email from an existing contact, use the [Change Signer](https://developers.pandadoc.com/reference/reassign-document-recipient) endpoint to replace a signer with this contact.  ### Recipient communication preferences  PandaDoc honors recipient opt-outs when re-notifying a recipient on a sent document. The request will return `400 Bad Request` in the following cases:  - **Email** — when changing a recipient\'s email or enabling email delivery, if the new email address has been marked as opted-out for your organization (for example, the recipient previously reported a PandaDoc email from your organization as spam). - **SMS** — when changing a recipient\'s phone number or enabling SMS delivery, if the recipient has opted out of receiving SMS messages (for example, by replying STOP).  To remove a recipient from the opt-out list, contact PandaDoc Support. 
     * Update Document Recipient
     * @param param the request object
     */
    public updateDocumentRecipientWithHttpInfo(param: DocumentRecipientsApiUpdateDocumentRecipientRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.updateDocumentRecipientWithHttpInfo(param.documentId, param.recipientId, param.documentRecipientUpdateRequest,  options).toPromise();
    }

    /**
     * Modify a recipient\'s personal details, or update a recipient group\'s name and members.  > 🚧 Before you start >  > To edit a recipient, please ensure that you have the \'Can Edit Document\' permission.  Use this endpoint to easily fix typos in a recipient\'s name or email, or to change any other recipient information in a sent document.   ### Editing a recipient group  When the `recipient_id` points to a recipient group, you can rename the group and/or change its members:  - Send `name` to rename the group. - Send `members` to replace the group\'s membership. The list you send becomes the group\'s new full membership: members you omit are removed, and new entries are added. Members are matched by `email`; for a retained member, only the contact fields you include (`first_name`, `last_name`) are updated, and omitted fields keep their existing values. - At least one of `name` or `members` must be provided, and `members` (when sent) must contain at least one member.  On a sent document, newly added members are notified and receive their access link, while removed members lose access.  Both individual recipient and recipient group edits return `204 No Content`.  > 📘 Please note that changes made to a recipient within a document will also update their `Contact` information. However, these changes will not update information about this recipient in other documents where they have already been added.  ### Document status  - You can edit a signer in the following document statuses:   - \'Draft\' (`document.draft`),   - \'Waiting Approval\' (`document.waiting_approval`),   - \'Approved\' (`document.approved`),   - \'Rejected\' (`document.rejected`),   - \'Sent\' (`document.sent`),   - \'Viewed\' (`document.viewed`), but only until they have signed the document. - You can edit a CC recipient in any document status **except**:   - \'Expired\' (`document.voided`),   - \'Declined\' (`document.declined`).  > 📘 Updating a recipient\'s email after sending a document >  > **Note**: If you update a recipient\'s email address after sending a document, they will receive an instant notification at the new email address, allowing them access to the document. Access via the previous email will be revoked.  ### Restrictions for updating a recipient\'s email  - You cannot change emails of PandaDoc users. - You cannot use the email addresses of existing contacts. If you need to use an email from an existing contact, use the [Change Signer](https://developers.pandadoc.com/reference/reassign-document-recipient) endpoint to replace a signer with this contact.  ### Recipient communication preferences  PandaDoc honors recipient opt-outs when re-notifying a recipient on a sent document. The request will return `400 Bad Request` in the following cases:  - **Email** — when changing a recipient\'s email or enabling email delivery, if the new email address has been marked as opted-out for your organization (for example, the recipient previously reported a PandaDoc email from your organization as spam). - **SMS** — when changing a recipient\'s phone number or enabling SMS delivery, if the recipient has opted out of receiving SMS messages (for example, by replying STOP).  To remove a recipient from the opt-out list, contact PandaDoc Support. 
     * Update Document Recipient
     * @param param the request object
     */
    public updateDocumentRecipient(param: DocumentRecipientsApiUpdateDocumentRecipientRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.updateDocumentRecipient(param.documentId, param.recipientId, param.documentRecipientUpdateRequest,  options).toPromise();
    }

}

import { ObservableDocumentRemindersApi } from "./ObservableAPI";
import { DocumentRemindersApiRequestFactory, DocumentRemindersApiResponseProcessor} from "../apis/DocumentRemindersApi";

export interface DocumentRemindersApiCreateManualReminderRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRemindersApicreateManualReminder
     */
    documentId: string
    /**
     * The recipients to remind and how to reach them. Pass one entry per recipient, each with its &#x60;recipient_id&#x60; and the &#x60;delivery_methods&#x60; (email and/or SMS) to use. 
     * @type DocumentSendManualReminderRequest
     * @memberof DocumentRemindersApicreateManualReminder
     */
    documentSendManualReminderRequest: DocumentSendManualReminderRequest
}

export interface DocumentRemindersApiGetDocumentAutoReminderSettingsRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRemindersApigetDocumentAutoReminderSettings
     */
    documentId: string
}

export interface DocumentRemindersApiStatusDocumentAutoReminderRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRemindersApistatusDocumentAutoReminder
     */
    documentId: string
}

export interface DocumentRemindersApiUpdateDocumentAutoReminderSettingsRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentRemindersApiupdateDocumentAutoReminderSettings
     */
    documentId: string
    /**
     * Auto reminder settings to apply. Set &#x60;enabled&#x60; to &#x60;false&#x60; to turn reminders off; to enable them, also provide the delivery method, the initial delay, and (for recurring reminders) the recurrence frequency. 
     * @type DocumentAutoRemindersUpdateRequest
     * @memberof DocumentRemindersApiupdateDocumentAutoReminderSettings
     */
    documentAutoRemindersUpdateRequest: DocumentAutoRemindersUpdateRequest
}

export class ObjectDocumentRemindersApi {
    private api: ObservableDocumentRemindersApi

    public constructor(configuration: Configuration, requestFactory?: DocumentRemindersApiRequestFactory, responseProcessor?: DocumentRemindersApiResponseProcessor) {
        this.api = new ObservableDocumentRemindersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Sends manual reminders to one or more recipients of a specified document. 
     * Send Manual Reminder
     * @param param the request object
     */
    public createManualReminderWithHttpInfo(param: DocumentRemindersApiCreateManualReminderRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentSendManualReminderResponse>> {
        return this.api.createManualReminderWithHttpInfo(param.documentId, param.documentSendManualReminderRequest,  options).toPromise();
    }

    /**
     * Sends manual reminders to one or more recipients of a specified document. 
     * Send Manual Reminder
     * @param param the request object
     */
    public createManualReminder(param: DocumentRemindersApiCreateManualReminderRequest, options?: ConfigurationOptions): Promise<DocumentSendManualReminderResponse> {
        return this.api.createManualReminder(param.documentId, param.documentSendManualReminderRequest,  options).toPromise();
    }

    /**
     * Retrieves the current auto reminder configuration for a specified document. 
     * Get Document Auto Reminder Settings
     * @param param the request object
     */
    public getDocumentAutoReminderSettingsWithHttpInfo(param: DocumentRemindersApiGetDocumentAutoReminderSettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<AutoReminders>> {
        return this.api.getDocumentAutoReminderSettingsWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * Retrieves the current auto reminder configuration for a specified document. 
     * Get Document Auto Reminder Settings
     * @param param the request object
     */
    public getDocumentAutoReminderSettings(param: DocumentRemindersApiGetDocumentAutoReminderSettingsRequest, options?: ConfigurationOptions): Promise<AutoReminders> {
        return this.api.getDocumentAutoReminderSettings(param.documentId,  options).toPromise();
    }

    /**
     * Retrieves the current auto reminder status per recipient for a specified document. Recipients who could not receive reminders due to validations (recipient groups, non-signers, etc.) will be skipped and not included in the response. 
     * Document Auto Reminder Status
     * @param param the request object
     */
    public statusDocumentAutoReminderWithHttpInfo(param: DocumentRemindersApiStatusDocumentAutoReminderRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentAutoRemindersResponse>> {
        return this.api.statusDocumentAutoReminderWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * Retrieves the current auto reminder status per recipient for a specified document. Recipients who could not receive reminders due to validations (recipient groups, non-signers, etc.) will be skipped and not included in the response. 
     * Document Auto Reminder Status
     * @param param the request object
     */
    public statusDocumentAutoReminder(param: DocumentRemindersApiStatusDocumentAutoReminderRequest, options?: ConfigurationOptions): Promise<DocumentAutoRemindersResponse> {
        return this.api.statusDocumentAutoReminder(param.documentId,  options).toPromise();
    }

    /**
     * Configures automatic reminders for document recipients.  These reminders are sent after the document\'s initial dispatch.  Settings include enabling reminders, delivery method (email/SMS), initial delay,  and recurrence frequency. 
     * Update Document Auto Reminder Settings
     * @param param the request object
     */
    public updateDocumentAutoReminderSettingsWithHttpInfo(param: DocumentRemindersApiUpdateDocumentAutoReminderSettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentAutoRemindersUpdateResponse>> {
        return this.api.updateDocumentAutoReminderSettingsWithHttpInfo(param.documentId, param.documentAutoRemindersUpdateRequest,  options).toPromise();
    }

    /**
     * Configures automatic reminders for document recipients.  These reminders are sent after the document\'s initial dispatch.  Settings include enabling reminders, delivery method (email/SMS), initial delay,  and recurrence frequency. 
     * Update Document Auto Reminder Settings
     * @param param the request object
     */
    public updateDocumentAutoReminderSettings(param: DocumentRemindersApiUpdateDocumentAutoReminderSettingsRequest, options?: ConfigurationOptions): Promise<DocumentAutoRemindersUpdateResponse> {
        return this.api.updateDocumentAutoReminderSettings(param.documentId, param.documentAutoRemindersUpdateRequest,  options).toPromise();
    }

}

import { ObservableDocumentSectionsApi } from "./ObservableAPI";
import { DocumentSectionsApiRequestFactory, DocumentSectionsApiResponseProcessor} from "../apis/DocumentSectionsApi";

export interface DocumentSectionsApiCreateDocumentSectionRequest {
    /**
     * Document ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSectionsApicreateDocumentSection
     */
    documentId: string
    /**
     * The section to add to the document.
     * @type UploadSectionRequest
     * @memberof DocumentSectionsApicreateDocumentSection
     */
    uploadSectionRequest: UploadSectionRequest
    /**
     * Determines how the fields are mapped when creating a section.   * document: Default value. The fields of the entire document are updated.   * upload: Only the fields from the created section are updated. The merge field is appended with the upload ID. 
     * Defaults to: undefined
     * @type &#39;document&#39; | &#39;upload&#39;
     * @memberof DocumentSectionsApicreateDocumentSection
     */
    mergeFieldScope?: 'document' | 'upload'
}

export interface DocumentSectionsApiCreateDocumentSectionFromUploadRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSectionsApicreateDocumentSectionFromUpload
     */
    documentId: string
    /**
     * Determines how the fields are mapped when creating a section.   * document: Default value. The fields of the entire document are updated.   * upload: Only the fields from the created section are updated. The merge field is appended with the upload ID. 
     * Defaults to: undefined
     * @type &#39;document&#39; | &#39;upload&#39;
     * @memberof DocumentSectionsApicreateDocumentSectionFromUpload
     */
    mergeFieldScope?: 'document' | 'upload'
    /**
     * Binary PDF/DocX/RTF File.
     * Defaults to: undefined
     * @type HttpFile
     * @memberof DocumentSectionsApicreateDocumentSectionFromUpload
     */
    file?: HttpFile
    /**
     * JSON as a multipart/form-data string.
     * Defaults to: undefined
     * @type UploadSectionByFileBase
     * @memberof DocumentSectionsApicreateDocumentSectionFromUpload
     */
    data?: UploadSectionByFileBase
}

export interface DocumentSectionsApiDeleteDocumentSectionRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSectionsApideleteDocumentSection
     */
    documentId: string
    /**
     * Specify section ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSectionsApideleteDocumentSection
     */
    sectionId: string
}

export interface DocumentSectionsApiDetailsDocumentSectionRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSectionsApidetailsDocumentSection
     */
    documentId: string
    /**
     * Section ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSectionsApidetailsDocumentSection
     */
    sectionId: string
}

export interface DocumentSectionsApiListDocumentSectionsRequest {
    /**
     * Document ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSectionsApilistDocumentSections
     */
    documentId: string
}

export interface DocumentSectionsApiStatusDocumentSectionUploadRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSectionsApistatusDocumentSectionUpload
     */
    documentId: string
    /**
     * Upload ID.
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSectionsApistatusDocumentSectionUpload
     */
    uploadId: string
}

export class ObjectDocumentSectionsApi {
    private api: ObservableDocumentSectionsApi

    public constructor(configuration: Configuration, requestFactory?: DocumentSectionsApiRequestFactory, responseProcessor?: DocumentSectionsApiResponseProcessor) {
        this.api = new ObservableDocumentSectionsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * With this endpoint, you can add a new section to an existing PandaDoc document (create a bundle).  You can upload a section to the document using a PandaDoc template or a file by URL.  > ⏱️ Document Section creation is a non-blocking (asynchronous) operation >  > The document creation process may take some time. >  > With a successful request, you receive a response with the created upload ID and status `document_sections_upload.uploaded`. After processing completes on our servers, usually a few seconds, the document moves to the `document_sections_upload.PROCESSED` status.  ## Using a PandaDoc template  <details>    > 🚧 Current Version Limitations   >    > Images in sections are currently not supported.    > 📘 Pricing tables note   >    > Each pricing table must have a unique name to populate it with data correctly.    A PandaDoc template is a document template created and edited in the PandaDoc web application. Our [help center](https://support.pandadoc.com/en/articles/9714616-save-time-with-a-reusable-template) has further information on PandaDoc templates.     If you don\'t have any PandaDoc Template yet, you can easily create one by clicking [Copy a Sample PandaDoc template](https://app.pandadoc.com/get-this-template/?pt=public_template&pub=eiC3a6qBVfEfbw7VCYgaeN). This will open the PandaDoc application in a new tab, copy the sample template into your account, and create a new document from the template. </details>  ## Using a File by URL  <details>      Using this endpoint you can add a section to the existing document. The section is created from a file you upload. The file can be a PDF, DocX, or RTF.    > 📘 We\'ve prepared two samples that you can use to test the request.   > Download them here:   >   > - [Download a Sample PDF with Form Fields](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FormFields.pdf)    > - [Download a Sample PDF with Field Tags](https://5132871.fs1.hubspotusercontent-na1.net/hubfs/5132871/SamplePandaDocPdf_FieldTags_updated.pdf)    > ❗️ Limitations   >    > * This method does not support multiple documents.   > * The maximum supported file size is 50 MB. API returns \"413 Request entity too large\" in case of bigger files.   > * PandaDoc does not support creating document from a PDF with encrypted files (to check whether a file is encrypted or not, try Get info -> Secure: Password Encrypted).    ### PDF Form Fields    PandaDoc recognizes PDF form fields. To enable this feature, pass the optional `parse_form_fields` value as `true` when making a create document section API call. We support Text fields, Dropdowns, and Signature fields.    If you would like to pass additional parameters to configure PDF form fields, use the PDF field name as an optId. You can use a PDF editor such as Adobe Acrobat, Foxit to get and edit field names in your PDF.    [**Download a Sample PDF with Form Fields**](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FormFields.pdf)    ### PDF/DocX/RTF Field Tags    This parsing format allows a word processor such as [Microsoft Word](https://support.office.com/en-us/article/Save-as-PDF-d85416c5-7d77-4fd6-a216-6f4bf7c7c110?ui=en-US&rs=en-US&ad=US) or [Google Docs](https://support.google.com/drive/answer/2423534?co=GENIE.Platform%3DDesktop&hl=en) to prepare a document and save it in PDF, DocX or RTF format.    Within the text, PandaDoc parses field tags. A field tag starts and ends with brackets. The field tag includes basic information on how to create a form field in the PandaDoc document. The request JSON object `optId` can also extend this information for even greater control.    Here is an example of how the field tag in a PDF/DocX/RTF  is converted to a text field in the PandaDoc document:    ![](https://files.readme.io/38afedf-ex3.png \"ex3.png\")    [**Download a Sample PDF with Field Tags**](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FieldTags.pdf)    #### PDF Field Tag Key    ![](https://files.readme.io/a81fbf1-field-tag-structure.png \"field-tag-structure.png\")    | Number | Key         | Description                                                                                                                                                                                                                                                                               | Example                           |   | :----- | :---------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------- |   | 1      | `fieldType` | Field type from the table documented below                                                                                                                                                                                                                                                | `signature`, or `s` for shorthand |   | 2      | `*`         | Optional `*` denotes the field is not required                                                                                                                                                                                                                                            | `*`                               |   | 3      | `role`      | Role name. Associate the field tag with a recipient role. Roles must be assigned to recipients in the request body. In this case we are using role `s1` to keep the length short and denote the concept of \"signer 1\". `s1` would be the value passed as role in a recipient JSON object. | `s1`                              |   | 4      | `optId`     | Optional field Id. Specify more information about the field tag within the post request by using this id.                                                                                                                                                                                 | `sigBox17`                        |   | 5      | `_____`     | Use underscores to widen the field if desired. The form fields in PandaDoc will scale to the length and size of your field tag.                                                                                                                                                           | `_____`                           |    > 🚧 Role names restrictions   >    > Underscores are not supported in role names for a file with a Field Tag.    #### PDF/DocX/RTF Field Tag Supported Types    | Field Type  | Short Notation | Is PandaDoc Field |   | :---------- | :------------- | :---------------- |   | `textfield` | `t`            | Field             |   | `checkbox`  | `c`            | Field             |   | `signature` | `s`            | Field             |   | `date`      | `d`            | Field             |   | `initials`  | `i`            | Field             |   | `dropdown`  | `dd`           | Field             |    ```json Field Tags Example   \"fields\": {       \"textfield\": {           \"value\": \"Jane\",         \"role\": \"user\"     },     \"dropdown\": {         \"value\": \"opt1\",         \"role\": \"user\",         \"options\":[           \"opt1\",           \"opt2\",           \"opt3\"         ]     },     \"checkbox\": {           \"value\": true,         \"role\": \"user\"     },     \"date\":{         \"value\": \"2022-05-20\",         \"role\": \"user\"     },     \"signature\": {           \"value\": \"\",         \"role\": \"user\"     }   }   ```    > 📘 Fields in PandaDoc   >    > The following article explains how to use Fields: [Everything you need to know about Fields](https://support.pandadoc.com/en/articles/9714583-fields)    ### Signing order    Set a signing order for document section sections created from a file.    ```json   \"recipients\": [       {         \"email\": \"josh@example.com\",       \"first_name\": \"Josh\",       \"last_name\": \"Ron\",       \"role\": \"user\",       \"signing_order\": 1     }   ]   ```    > 📘 Signing order in PandaDoc   >   > The following article explains how to use signing order: [How to use signing order](https://support.pandadoc.com/en/articles/9714771-signing-order)    ### Error handling    | Error description | Type | Root cause |   |---|---|---|   | Document version 1 is not supported. | Validation errors: Form fields | The creation document section is supported only for document version 2 |   | PDF content hasn\'t been processed: document is broken or locked | Processing errors: Failed to process document content | Document converter service can’t process PDF. This may be caused by locked PDF or if it’s broken. |   | Error occurred while parsing PDF field tags. Please try PDF flattening or reach out to support | Processing errors: Field tag / Form field validation error | Doc converter managed to parse PDF and extract tags, but at least 1 of them is invalid (having negative position, for example). Usually we recommend PDF flattening and it helps |   | No role=\'{role}\' for field tag specified in `recipients` found, roles passed were {roles} | Validation errors: Field tags | Role is invalid. When the role specified in field tag is empty or wasn’t provided in a payload for any recipient |   | All field tags within PDF must be declared within `fields`  object of the JSON Payload. No field with optId=\'{optid}\' found in fields object, fields passed were {optids} | Validation errors: Field tags | Label is invalid. Occurs when **optId** specified in field tag is empty or no field with **name = optId** was provided in a payload |   | One of field tags in PDF with type=\'{field}\' doesn\'t have a role | Validation errors: Field tags | Field tag in PDF has no role. One of field tags in PDF with type=% doesn\'t have a role. |   | Role for form field with name=\'{role}\' is not provided in payload | Validation errors: Form fields | Role for form field with ‘name’ is not provided. Occurs when `role` for form field with name=%s  is not provided in payload |   | Field for form field with name=\'{name}\' is not specified in payload, available names are {names} | Validation errors: Form fields | Field ‘name’ is not specified in payload. Occurs when no field with name = form field name was provided in a payload |   | No role=\'{role}\' for form field specified in \'recipients\' found, roles passed were {roles}\" | Validation errors: Form fields | Failed to resolve field actor for `role` in form field with ‘name’.   Occurs when role from the form field is not found in recipient’s from payload |   | Failed to download file from link {url}. | Source errors | Error on attempt to download file.   An error has occurred on an attempt to download file using the provided ‘url’ in payload |   | Failed to download file from link {url} (status code: {status code}) | Source errors | Error with HTTP status code on attempt to download file.   An error has occurred on an attempt to download file using the provided ‘url’ in payload - remote server responded with the HTTP status code |   | Content type=\'{type}\' is not supported, available types are {types} | Source errors | Content type is not supported.   Content type should be one of the following: PDF, ZIP, doc, docx, RTF |   | The maximum file size is exceeded, limit is {limit} MB | Source errors | The file size has exceeded the allowed limits. An error occurred while trying to download a file that is too large (limit is 50M) |        </details> 
     * Create Document Section
     * @param param the request object
     */
    public createDocumentSectionWithHttpInfo(param: DocumentSectionsApiCreateDocumentSectionRequest, options?: ConfigurationOptions): Promise<HttpInfo<UploadSectionResponse>> {
        return this.api.createDocumentSectionWithHttpInfo(param.documentId, param.uploadSectionRequest, param.mergeFieldScope,  options).toPromise();
    }

    /**
     * With this endpoint, you can add a new section to an existing PandaDoc document (create a bundle).  You can upload a section to the document using a PandaDoc template or a file by URL.  > ⏱️ Document Section creation is a non-blocking (asynchronous) operation >  > The document creation process may take some time. >  > With a successful request, you receive a response with the created upload ID and status `document_sections_upload.uploaded`. After processing completes on our servers, usually a few seconds, the document moves to the `document_sections_upload.PROCESSED` status.  ## Using a PandaDoc template  <details>    > 🚧 Current Version Limitations   >    > Images in sections are currently not supported.    > 📘 Pricing tables note   >    > Each pricing table must have a unique name to populate it with data correctly.    A PandaDoc template is a document template created and edited in the PandaDoc web application. Our [help center](https://support.pandadoc.com/en/articles/9714616-save-time-with-a-reusable-template) has further information on PandaDoc templates.     If you don\'t have any PandaDoc Template yet, you can easily create one by clicking [Copy a Sample PandaDoc template](https://app.pandadoc.com/get-this-template/?pt=public_template&pub=eiC3a6qBVfEfbw7VCYgaeN). This will open the PandaDoc application in a new tab, copy the sample template into your account, and create a new document from the template. </details>  ## Using a File by URL  <details>      Using this endpoint you can add a section to the existing document. The section is created from a file you upload. The file can be a PDF, DocX, or RTF.    > 📘 We\'ve prepared two samples that you can use to test the request.   > Download them here:   >   > - [Download a Sample PDF with Form Fields](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FormFields.pdf)    > - [Download a Sample PDF with Field Tags](https://5132871.fs1.hubspotusercontent-na1.net/hubfs/5132871/SamplePandaDocPdf_FieldTags_updated.pdf)    > ❗️ Limitations   >    > * This method does not support multiple documents.   > * The maximum supported file size is 50 MB. API returns \"413 Request entity too large\" in case of bigger files.   > * PandaDoc does not support creating document from a PDF with encrypted files (to check whether a file is encrypted or not, try Get info -> Secure: Password Encrypted).    ### PDF Form Fields    PandaDoc recognizes PDF form fields. To enable this feature, pass the optional `parse_form_fields` value as `true` when making a create document section API call. We support Text fields, Dropdowns, and Signature fields.    If you would like to pass additional parameters to configure PDF form fields, use the PDF field name as an optId. You can use a PDF editor such as Adobe Acrobat, Foxit to get and edit field names in your PDF.    [**Download a Sample PDF with Form Fields**](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FormFields.pdf)    ### PDF/DocX/RTF Field Tags    This parsing format allows a word processor such as [Microsoft Word](https://support.office.com/en-us/article/Save-as-PDF-d85416c5-7d77-4fd6-a216-6f4bf7c7c110?ui=en-US&rs=en-US&ad=US) or [Google Docs](https://support.google.com/drive/answer/2423534?co=GENIE.Platform%3DDesktop&hl=en) to prepare a document and save it in PDF, DocX or RTF format.    Within the text, PandaDoc parses field tags. A field tag starts and ends with brackets. The field tag includes basic information on how to create a form field in the PandaDoc document. The request JSON object `optId` can also extend this information for even greater control.    Here is an example of how the field tag in a PDF/DocX/RTF  is converted to a text field in the PandaDoc document:    ![](https://files.readme.io/38afedf-ex3.png \"ex3.png\")    [**Download a Sample PDF with Field Tags**](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FieldTags.pdf)    #### PDF Field Tag Key    ![](https://files.readme.io/a81fbf1-field-tag-structure.png \"field-tag-structure.png\")    | Number | Key         | Description                                                                                                                                                                                                                                                                               | Example                           |   | :----- | :---------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------- |   | 1      | `fieldType` | Field type from the table documented below                                                                                                                                                                                                                                                | `signature`, or `s` for shorthand |   | 2      | `*`         | Optional `*` denotes the field is not required                                                                                                                                                                                                                                            | `*`                               |   | 3      | `role`      | Role name. Associate the field tag with a recipient role. Roles must be assigned to recipients in the request body. In this case we are using role `s1` to keep the length short and denote the concept of \"signer 1\". `s1` would be the value passed as role in a recipient JSON object. | `s1`                              |   | 4      | `optId`     | Optional field Id. Specify more information about the field tag within the post request by using this id.                                                                                                                                                                                 | `sigBox17`                        |   | 5      | `_____`     | Use underscores to widen the field if desired. The form fields in PandaDoc will scale to the length and size of your field tag.                                                                                                                                                           | `_____`                           |    > 🚧 Role names restrictions   >    > Underscores are not supported in role names for a file with a Field Tag.    #### PDF/DocX/RTF Field Tag Supported Types    | Field Type  | Short Notation | Is PandaDoc Field |   | :---------- | :------------- | :---------------- |   | `textfield` | `t`            | Field             |   | `checkbox`  | `c`            | Field             |   | `signature` | `s`            | Field             |   | `date`      | `d`            | Field             |   | `initials`  | `i`            | Field             |   | `dropdown`  | `dd`           | Field             |    ```json Field Tags Example   \"fields\": {       \"textfield\": {           \"value\": \"Jane\",         \"role\": \"user\"     },     \"dropdown\": {         \"value\": \"opt1\",         \"role\": \"user\",         \"options\":[           \"opt1\",           \"opt2\",           \"opt3\"         ]     },     \"checkbox\": {           \"value\": true,         \"role\": \"user\"     },     \"date\":{         \"value\": \"2022-05-20\",         \"role\": \"user\"     },     \"signature\": {           \"value\": \"\",         \"role\": \"user\"     }   }   ```    > 📘 Fields in PandaDoc   >    > The following article explains how to use Fields: [Everything you need to know about Fields](https://support.pandadoc.com/en/articles/9714583-fields)    ### Signing order    Set a signing order for document section sections created from a file.    ```json   \"recipients\": [       {         \"email\": \"josh@example.com\",       \"first_name\": \"Josh\",       \"last_name\": \"Ron\",       \"role\": \"user\",       \"signing_order\": 1     }   ]   ```    > 📘 Signing order in PandaDoc   >   > The following article explains how to use signing order: [How to use signing order](https://support.pandadoc.com/en/articles/9714771-signing-order)    ### Error handling    | Error description | Type | Root cause |   |---|---|---|   | Document version 1 is not supported. | Validation errors: Form fields | The creation document section is supported only for document version 2 |   | PDF content hasn\'t been processed: document is broken or locked | Processing errors: Failed to process document content | Document converter service can’t process PDF. This may be caused by locked PDF or if it’s broken. |   | Error occurred while parsing PDF field tags. Please try PDF flattening or reach out to support | Processing errors: Field tag / Form field validation error | Doc converter managed to parse PDF and extract tags, but at least 1 of them is invalid (having negative position, for example). Usually we recommend PDF flattening and it helps |   | No role=\'{role}\' for field tag specified in `recipients` found, roles passed were {roles} | Validation errors: Field tags | Role is invalid. When the role specified in field tag is empty or wasn’t provided in a payload for any recipient |   | All field tags within PDF must be declared within `fields`  object of the JSON Payload. No field with optId=\'{optid}\' found in fields object, fields passed were {optids} | Validation errors: Field tags | Label is invalid. Occurs when **optId** specified in field tag is empty or no field with **name = optId** was provided in a payload |   | One of field tags in PDF with type=\'{field}\' doesn\'t have a role | Validation errors: Field tags | Field tag in PDF has no role. One of field tags in PDF with type=% doesn\'t have a role. |   | Role for form field with name=\'{role}\' is not provided in payload | Validation errors: Form fields | Role for form field with ‘name’ is not provided. Occurs when `role` for form field with name=%s  is not provided in payload |   | Field for form field with name=\'{name}\' is not specified in payload, available names are {names} | Validation errors: Form fields | Field ‘name’ is not specified in payload. Occurs when no field with name = form field name was provided in a payload |   | No role=\'{role}\' for form field specified in \'recipients\' found, roles passed were {roles}\" | Validation errors: Form fields | Failed to resolve field actor for `role` in form field with ‘name’.   Occurs when role from the form field is not found in recipient’s from payload |   | Failed to download file from link {url}. | Source errors | Error on attempt to download file.   An error has occurred on an attempt to download file using the provided ‘url’ in payload |   | Failed to download file from link {url} (status code: {status code}) | Source errors | Error with HTTP status code on attempt to download file.   An error has occurred on an attempt to download file using the provided ‘url’ in payload - remote server responded with the HTTP status code |   | Content type=\'{type}\' is not supported, available types are {types} | Source errors | Content type is not supported.   Content type should be one of the following: PDF, ZIP, doc, docx, RTF |   | The maximum file size is exceeded, limit is {limit} MB | Source errors | The file size has exceeded the allowed limits. An error occurred while trying to download a file that is too large (limit is 50M) |        </details> 
     * Create Document Section
     * @param param the request object
     */
    public createDocumentSection(param: DocumentSectionsApiCreateDocumentSectionRequest, options?: ConfigurationOptions): Promise<UploadSectionResponse> {
        return this.api.createDocumentSection(param.documentId, param.uploadSectionRequest, param.mergeFieldScope,  options).toPromise();
    }

    /**
     * With this endpoint, you can add a new section to an existing PandaDoc document (create a bundle). The section is created from a file you upload. The file can be a PDF, DocX, or RTF.  > 📘 We\'ve prepared two samples that you can use to test the request. > Download them here: > > - [Download a Sample PDF with Form Fields](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FormFields.pdf)  > - [Download a Sample PDF with Field Tags](https://5132871.fs1.hubspotusercontent-na1.net/hubfs/5132871/SamplePandaDocPdf_FieldTags_updated.pdf)   > 🚧 Usage specifics >  > 1. This method uses a `multipart/form-data` request type instead of the `application/json` typically found in the PandaDoc API. This is to accommodate the upload of the included document. > 2. You can send a URL instead of a file in the document creation request.   >    In this case, you need to use the `application/json` content type and add the URL parameter in the body request. As an example, see [Create from public PDF](https://developers.pandadoc.com/docs/create-and-send-a-document-from-a-publicly-available-pdf) guide for more details. > 3. A file you upload is not stored in your PandaDoc account, so you have to upload it with every request.  > ❗️ Limitations >  > 1. This method does not support multiple documents. > 2. The maximum supported file size is 50 MB. API returns \"413 Request entity too large\" in case of bigger files. > 3. PandaDoc does not support creating document from a PDF with encrypted files (to check whether a file is encrypted or not, try Get info -> Secure: Password Encrypted).  > ⏱️ Document Section creation is a non-blocking (asynchronous) operation >  > The document creation process may take some time. >  > With a successful request, you receive a response with the created upload ID and status `document_sections_upload.uploaded`. After processing completes on our servers, usually a few seconds, the document moves to the `document_sections_upload.PROCESSED` status.  ## PDF Form Fields  PandaDoc recognizes PDF form fields. To enable this feature, pass the optional `parse_form_fields` value as `true` when making a create document section API call. We support Text fields, Dropdowns, and Signature fields.  If you would like to pass additional parameters to configure PDF form fields, use the PDF field name as an optId. You can use a PDF editor such as Adobe Acrobat, Foxit to get and edit field names in your PDF.  [**Download a Sample PDF with Form Fields**](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FormFields.pdf)  ## PDF/DocX/RTF Field Tags  This parsing format allows a word processor such as [Microsoft Word](https://support.office.com/en-us/article/Save-as-PDF-d85416c5-7d77-4fd6-a216-6f4bf7c7c110?ui=en-US&rs=en-US&ad=US) or [Google Docs](https://support.google.com/drive/answer/2423534?co=GENIE.Platform%3DDesktop&hl=en) to prepare a document and save it in PDF, DocX or RTF format.  Within the text, PandaDoc parses field tags. A field tag starts and ends with brackets. The field tag includes basic information on how to create a form field in the PandaDoc document. The request JSON object `optId` can also extend this information for even greater control.  Here is an example of how the field tag in a PDF/DocX/RTF  is converted to a text field in the PandaDoc document:  ![](https://files.readme.io/38afedf-ex3.png \"ex3.png\")  [**Download a Sample PDF with Field Tags**](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FieldTags.pdf)  <details>    ### PDF Field Tag Key    ![](https://files.readme.io/a81fbf1-field-tag-structure.png \"field-tag-structure.png\")    | Number | Key         | Description                                                                                                                                                                                                                                                                               | Example                           |   | :----- | :---------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------- |   | 1      | `fieldType` | Field type from the table documented below                                                                                                                                                                                                                                                | `signature`, or `s` for shorthand |   | 2      | `*`         | Optional `*` denotes the field is not required                                                                                                                                                                                                                                            | `*`                               |   | 3      | `role`      | Role name. Associate the field tag with a recipient role. Roles must be assigned to recipients in the request body. In this case we are using role `s1` to keep the length short and denote the concept of \"signer 1\". `s1` would be the value passed as role in a recipient JSON object. | `s1`                              |   | 4      | `optId`     | Optional field Id. Specify more information about the field tag within the post request by using this id.                                                                                                                                                                                 | `sigBox17`                        |   | 5      | `_____`     | Use underscores to widen the field if desired. The form fields in PandaDoc will scale to the length and size of your field tag.                                                                                                                                                           | `_____`                           |    > 🚧 Role names restrictions   >    > Underscores are not supported in role names for a file with a Field Tag.    ### PDF/DocX/RTF Field Tag Supported Types    | Field Type  | Short Notation | Is PandaDoc Field |   | :---------- | :------------- | :---------------- |   | `textfield` | `t`            | Field             |   | `checkbox`  | `c`            | Field             |   | `signature` | `s`            | Field             |   | `date`      | `d`            | Field             |   | `initials`  | `i`            | Field             |   | `dropdown`  | `dd`           | Field             |    > 📘 Fields in PandaDoc   >    > The following article explains how to use Fields: [Everything you need to know about Fields](https://support.pandadoc.com/en/articles/9714583-fields)    ```json Field Tags Example   \"fields\": {             \"textfield\": {                 \"value\": \"Jane\",               \"role\": \"user\"           },           \"dropdown\": {               \"value\": \"opt1\",               \"role\": \"user\",               \"options\":[                 \"opt1\",                 \"opt2\",                 \"opt3\"               ]           },           \"checkbox\": {                 \"value\": true,               \"role\": \"user\"           },           \"date\":{               \"value\": \"2022-05-20\",               \"role\": \"user\"           },           \"signature\": {                 \"value\": \"\",               \"role\": \"user\"           }       }   ```  </details>  ## Signing order  Set a signing order for document section sections created from a file.  ```json \"recipients\": [     {       \"email\": \"josh@example.com\",     \"first_name\": \"Josh\",     \"last_name\": \"Ron\",     \"role\": \"user\",     \"signing_order\": 1   } ] ```  ## Error handling  | Error description | Type | Root cause | |---|---|---| | Document version 1 is not supported. | Validation errors: Form fields | The creation document section is supported only for document version 2 | | PDF content hasn\'t been processed: document is broken or locked | Processing errors: Failed to process document content | Document converter service can’t process PDF. This may be caused by locked PDF or if it’s broken. | | Error occurred while parsing PDF field tags. Please try PDF flattening or reach out to support | Processing errors: Field tag / Form field validation error | Doc converter managed to parse PDF and extract tags, but at least 1 of them is invalid (having negative position, for example). Usually we recommend PDF flattening and it helps | | No role=\'{role}\' for field tag specified in `recipients` found, roles passed were {roles} | Validation errors: Field tags | Role is invalid. When the role specified in field tag is empty or wasn’t provided in a payload for any recipient | | All field tags within PDF must be declared within `fields`  object of the JSON Payload. No field with optId=\'{optid}\' found in fields object, fields passed were {optids} | Validation errors: Field tags | Label is invalid. Occurs when **optId** specified in field tag is empty or no field with **name = optId** was provided in a payload | | One of field tags in PDF with type=\'{field}\' doesn\'t have a role | Validation errors: Field tags | Field tag in PDF has no role. One of field tags in PDF with type=% doesn\'t have a role. | | Role for form field with name=\'{role}\' is not provided in payload | Validation errors: Form fields | Role for form field with ‘name’ is not provided. Occurs when `role` for form field with name=%s  is not provided in payload | | Field for form field with name=\'{name}\' is not specified in payload, available names are {names} | Validation errors: Form fields | Field ‘name’ is not specified in payload. Occurs when no field with name = form field name was provided in a payload | | No role=\'{role}\' for form field specified in \'recipients\' found, roles passed were {roles}\" | Validation errors: Form fields | Failed to resolve field actor for `role` in form field with ‘name’.   Occurs when role from the form field is not found in recipient’s from payload | | Failed to download file from link {url}. | Source errors | Error on attempt to download file.   An error has occurred on an attempt to download file using the provided ‘url’ in payload | | Failed to download file from link {url} (status code: {status code}) | Source errors | Error with HTTP status code on attempt to download file.   An error has occurred on an attempt to download file using the provided ‘url’ in payload - remote server responded with the HTTP status code | | Content type=\'{type}\' is not supported, available types are {types} | Source errors | Content type is not supported.   Content type should be one of the following: PDF, ZIP, doc, docx, RTF | | The maximum file size is exceeded, limit is {limit} MB | Source errors | The file size has exceeded the allowed limits. An error occurred while trying to download a file that is too large (limit is 50M) | 
     * Create Document Section from File Upload
     * @param param the request object
     */
    public createDocumentSectionFromUploadWithHttpInfo(param: DocumentSectionsApiCreateDocumentSectionFromUploadRequest, options?: ConfigurationOptions): Promise<HttpInfo<UploadSectionResponse>> {
        return this.api.createDocumentSectionFromUploadWithHttpInfo(param.documentId, param.mergeFieldScope, param.file, param.data,  options).toPromise();
    }

    /**
     * With this endpoint, you can add a new section to an existing PandaDoc document (create a bundle). The section is created from a file you upload. The file can be a PDF, DocX, or RTF.  > 📘 We\'ve prepared two samples that you can use to test the request. > Download them here: > > - [Download a Sample PDF with Form Fields](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FormFields.pdf)  > - [Download a Sample PDF with Field Tags](https://5132871.fs1.hubspotusercontent-na1.net/hubfs/5132871/SamplePandaDocPdf_FieldTags_updated.pdf)   > 🚧 Usage specifics >  > 1. This method uses a `multipart/form-data` request type instead of the `application/json` typically found in the PandaDoc API. This is to accommodate the upload of the included document. > 2. You can send a URL instead of a file in the document creation request.   >    In this case, you need to use the `application/json` content type and add the URL parameter in the body request. As an example, see [Create from public PDF](https://developers.pandadoc.com/docs/create-and-send-a-document-from-a-publicly-available-pdf) guide for more details. > 3. A file you upload is not stored in your PandaDoc account, so you have to upload it with every request.  > ❗️ Limitations >  > 1. This method does not support multiple documents. > 2. The maximum supported file size is 50 MB. API returns \"413 Request entity too large\" in case of bigger files. > 3. PandaDoc does not support creating document from a PDF with encrypted files (to check whether a file is encrypted or not, try Get info -> Secure: Password Encrypted).  > ⏱️ Document Section creation is a non-blocking (asynchronous) operation >  > The document creation process may take some time. >  > With a successful request, you receive a response with the created upload ID and status `document_sections_upload.uploaded`. After processing completes on our servers, usually a few seconds, the document moves to the `document_sections_upload.PROCESSED` status.  ## PDF Form Fields  PandaDoc recognizes PDF form fields. To enable this feature, pass the optional `parse_form_fields` value as `true` when making a create document section API call. We support Text fields, Dropdowns, and Signature fields.  If you would like to pass additional parameters to configure PDF form fields, use the PDF field name as an optId. You can use a PDF editor such as Adobe Acrobat, Foxit to get and edit field names in your PDF.  [**Download a Sample PDF with Form Fields**](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FormFields.pdf)  ## PDF/DocX/RTF Field Tags  This parsing format allows a word processor such as [Microsoft Word](https://support.office.com/en-us/article/Save-as-PDF-d85416c5-7d77-4fd6-a216-6f4bf7c7c110?ui=en-US&rs=en-US&ad=US) or [Google Docs](https://support.google.com/drive/answer/2423534?co=GENIE.Platform%3DDesktop&hl=en) to prepare a document and save it in PDF, DocX or RTF format.  Within the text, PandaDoc parses field tags. A field tag starts and ends with brackets. The field tag includes basic information on how to create a form field in the PandaDoc document. The request JSON object `optId` can also extend this information for even greater control.  Here is an example of how the field tag in a PDF/DocX/RTF  is converted to a text field in the PandaDoc document:  ![](https://files.readme.io/38afedf-ex3.png \"ex3.png\")  [**Download a Sample PDF with Field Tags**](https://cdn2.hubspot.net/hubfs/2127247/public-templates/SamplePandaDocPdf_FieldTags.pdf)  <details>    ### PDF Field Tag Key    ![](https://files.readme.io/a81fbf1-field-tag-structure.png \"field-tag-structure.png\")    | Number | Key         | Description                                                                                                                                                                                                                                                                               | Example                           |   | :----- | :---------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------- |   | 1      | `fieldType` | Field type from the table documented below                                                                                                                                                                                                                                                | `signature`, or `s` for shorthand |   | 2      | `*`         | Optional `*` denotes the field is not required                                                                                                                                                                                                                                            | `*`                               |   | 3      | `role`      | Role name. Associate the field tag with a recipient role. Roles must be assigned to recipients in the request body. In this case we are using role `s1` to keep the length short and denote the concept of \"signer 1\". `s1` would be the value passed as role in a recipient JSON object. | `s1`                              |   | 4      | `optId`     | Optional field Id. Specify more information about the field tag within the post request by using this id.                                                                                                                                                                                 | `sigBox17`                        |   | 5      | `_____`     | Use underscores to widen the field if desired. The form fields in PandaDoc will scale to the length and size of your field tag.                                                                                                                                                           | `_____`                           |    > 🚧 Role names restrictions   >    > Underscores are not supported in role names for a file with a Field Tag.    ### PDF/DocX/RTF Field Tag Supported Types    | Field Type  | Short Notation | Is PandaDoc Field |   | :---------- | :------------- | :---------------- |   | `textfield` | `t`            | Field             |   | `checkbox`  | `c`            | Field             |   | `signature` | `s`            | Field             |   | `date`      | `d`            | Field             |   | `initials`  | `i`            | Field             |   | `dropdown`  | `dd`           | Field             |    > 📘 Fields in PandaDoc   >    > The following article explains how to use Fields: [Everything you need to know about Fields](https://support.pandadoc.com/en/articles/9714583-fields)    ```json Field Tags Example   \"fields\": {             \"textfield\": {                 \"value\": \"Jane\",               \"role\": \"user\"           },           \"dropdown\": {               \"value\": \"opt1\",               \"role\": \"user\",               \"options\":[                 \"opt1\",                 \"opt2\",                 \"opt3\"               ]           },           \"checkbox\": {                 \"value\": true,               \"role\": \"user\"           },           \"date\":{               \"value\": \"2022-05-20\",               \"role\": \"user\"           },           \"signature\": {                 \"value\": \"\",               \"role\": \"user\"           }       }   ```  </details>  ## Signing order  Set a signing order for document section sections created from a file.  ```json \"recipients\": [     {       \"email\": \"josh@example.com\",     \"first_name\": \"Josh\",     \"last_name\": \"Ron\",     \"role\": \"user\",     \"signing_order\": 1   } ] ```  ## Error handling  | Error description | Type | Root cause | |---|---|---| | Document version 1 is not supported. | Validation errors: Form fields | The creation document section is supported only for document version 2 | | PDF content hasn\'t been processed: document is broken or locked | Processing errors: Failed to process document content | Document converter service can’t process PDF. This may be caused by locked PDF or if it’s broken. | | Error occurred while parsing PDF field tags. Please try PDF flattening or reach out to support | Processing errors: Field tag / Form field validation error | Doc converter managed to parse PDF and extract tags, but at least 1 of them is invalid (having negative position, for example). Usually we recommend PDF flattening and it helps | | No role=\'{role}\' for field tag specified in `recipients` found, roles passed were {roles} | Validation errors: Field tags | Role is invalid. When the role specified in field tag is empty or wasn’t provided in a payload for any recipient | | All field tags within PDF must be declared within `fields`  object of the JSON Payload. No field with optId=\'{optid}\' found in fields object, fields passed were {optids} | Validation errors: Field tags | Label is invalid. Occurs when **optId** specified in field tag is empty or no field with **name = optId** was provided in a payload | | One of field tags in PDF with type=\'{field}\' doesn\'t have a role | Validation errors: Field tags | Field tag in PDF has no role. One of field tags in PDF with type=% doesn\'t have a role. | | Role for form field with name=\'{role}\' is not provided in payload | Validation errors: Form fields | Role for form field with ‘name’ is not provided. Occurs when `role` for form field with name=%s  is not provided in payload | | Field for form field with name=\'{name}\' is not specified in payload, available names are {names} | Validation errors: Form fields | Field ‘name’ is not specified in payload. Occurs when no field with name = form field name was provided in a payload | | No role=\'{role}\' for form field specified in \'recipients\' found, roles passed were {roles}\" | Validation errors: Form fields | Failed to resolve field actor for `role` in form field with ‘name’.   Occurs when role from the form field is not found in recipient’s from payload | | Failed to download file from link {url}. | Source errors | Error on attempt to download file.   An error has occurred on an attempt to download file using the provided ‘url’ in payload | | Failed to download file from link {url} (status code: {status code}) | Source errors | Error with HTTP status code on attempt to download file.   An error has occurred on an attempt to download file using the provided ‘url’ in payload - remote server responded with the HTTP status code | | Content type=\'{type}\' is not supported, available types are {types} | Source errors | Content type is not supported.   Content type should be one of the following: PDF, ZIP, doc, docx, RTF | | The maximum file size is exceeded, limit is {limit} MB | Source errors | The file size has exceeded the allowed limits. An error occurred while trying to download a file that is too large (limit is 50M) | 
     * Create Document Section from File Upload
     * @param param the request object
     */
    public createDocumentSectionFromUpload(param: DocumentSectionsApiCreateDocumentSectionFromUploadRequest, options?: ConfigurationOptions): Promise<UploadSectionResponse> {
        return this.api.createDocumentSectionFromUpload(param.documentId, param.mergeFieldScope, param.file, param.data,  options).toPromise();
    }

    /**
     * Removes selected section from the document.
     * Delete Document Section
     * @param param the request object
     */
    public deleteDocumentSectionWithHttpInfo(param: DocumentSectionsApiDeleteDocumentSectionRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteDocumentSectionWithHttpInfo(param.documentId, param.sectionId,  options).toPromise();
    }

    /**
     * Removes selected section from the document.
     * Delete Document Section
     * @param param the request object
     */
    public deleteDocumentSection(param: DocumentSectionsApiDeleteDocumentSectionRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteDocumentSection(param.documentId, param.sectionId,  options).toPromise();
    }

    /**
     * Receive information about each section.
     * Document Section Details
     * @param param the request object
     */
    public detailsDocumentSectionWithHttpInfo(param: DocumentSectionsApiDetailsDocumentSectionRequest, options?: ConfigurationOptions): Promise<HttpInfo<SectionInfoResponse>> {
        return this.api.detailsDocumentSectionWithHttpInfo(param.documentId, param.sectionId,  options).toPromise();
    }

    /**
     * Receive information about each section.
     * Document Section Details
     * @param param the request object
     */
    public detailsDocumentSection(param: DocumentSectionsApiDetailsDocumentSectionRequest, options?: ConfigurationOptions): Promise<SectionInfoResponse> {
        return this.api.detailsDocumentSection(param.documentId, param.sectionId,  options).toPromise();
    }

    /**
     * Retrieve information about the sections within a document. 
     * List Document Sections
     * @param param the request object
     */
    public listDocumentSectionsWithHttpInfo(param: DocumentSectionsApiListDocumentSectionsRequest, options?: ConfigurationOptions): Promise<HttpInfo<UploadSectionListResponse>> {
        return this.api.listDocumentSectionsWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * Retrieve information about the sections within a document. 
     * List Document Sections
     * @param param the request object
     */
    public listDocumentSections(param: DocumentSectionsApiListDocumentSectionsRequest, options?: ConfigurationOptions): Promise<UploadSectionListResponse> {
        return this.api.listDocumentSections(param.documentId,  options).toPromise();
    }

    /**
     * Receive the upload status of the document and sections by their `upload_id`.  Requesting document section upload status is useful to ensure a document section upload is in the expected state before calling additional API methods.  In response, you receive an array with `sections_uuid`. You can receive information about each section using the [Document Section Info](https://developers.pandadoc.com/reference/details-document-section) endpoint.  ```json     \"section_uuids\": [         \"H8T8CJofGY6JwTsWsPuDEF\",         \"8MwLaU4SaZywqLiDk26mDF\"     ] ```  ## Available Document Section Upload Statuses  The following is a complete list of all possible document statuses returned:  | Document Status                      | Status Description                                                                                                                                                | | :----------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- | | `document_sections_upload.UPLOADED`  | The document section upload process has just been created. It is in processing and will be in `document_sections_upload.PROCESSED` state momentarily.             | | `document_sections_upload.PROCESSED` | The document sections upload is processed and the sections are already created in the document. All aspects of the document sections can be edited in this state. | | `document_sections_upload.ERROR`     | Document section upload procces has been failed. For more information check error details in the response.                                                        | 
     * Get Document Section Upload Status
     * @param param the request object
     */
    public statusDocumentSectionUploadWithHttpInfo(param: DocumentSectionsApiStatusDocumentSectionUploadRequest, options?: ConfigurationOptions): Promise<HttpInfo<UploadSectionStatusResponse>> {
        return this.api.statusDocumentSectionUploadWithHttpInfo(param.documentId, param.uploadId,  options).toPromise();
    }

    /**
     * Receive the upload status of the document and sections by their `upload_id`.  Requesting document section upload status is useful to ensure a document section upload is in the expected state before calling additional API methods.  In response, you receive an array with `sections_uuid`. You can receive information about each section using the [Document Section Info](https://developers.pandadoc.com/reference/details-document-section) endpoint.  ```json     \"section_uuids\": [         \"H8T8CJofGY6JwTsWsPuDEF\",         \"8MwLaU4SaZywqLiDk26mDF\"     ] ```  ## Available Document Section Upload Statuses  The following is a complete list of all possible document statuses returned:  | Document Status                      | Status Description                                                                                                                                                | | :----------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------- | | `document_sections_upload.UPLOADED`  | The document section upload process has just been created. It is in processing and will be in `document_sections_upload.PROCESSED` state momentarily.             | | `document_sections_upload.PROCESSED` | The document sections upload is processed and the sections are already created in the document. All aspects of the document sections can be edited in this state. | | `document_sections_upload.ERROR`     | Document section upload procces has been failed. For more information check error details in the response.                                                        | 
     * Get Document Section Upload Status
     * @param param the request object
     */
    public statusDocumentSectionUpload(param: DocumentSectionsApiStatusDocumentSectionUploadRequest, options?: ConfigurationOptions): Promise<UploadSectionStatusResponse> {
        return this.api.statusDocumentSectionUpload(param.documentId, param.uploadId,  options).toPromise();
    }

}

import { ObservableDocumentSettingsApi } from "./ObservableAPI";
import { DocumentSettingsApiRequestFactory, DocumentSettingsApiResponseProcessor} from "../apis/DocumentSettingsApi";

export interface DocumentSettingsApiGetDocumentSettingsRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSettingsApigetDocumentSettings
     */
    documentId: string
}

export interface DocumentSettingsApiUpdateDocumentSettingsRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof DocumentSettingsApiupdateDocumentSettings
     */
    documentId: string
    /**
     * Settings to change on the document. Only the properties you send are applied — for example, &#x60;language&#x60;, &#x60;qualified_electronic_signature&#x60;, &#x60;expires_in&#x60;, and &#x60;suggest_edits&#x60;. 
     * @type DocumentSettingsUpdateRequest
     * @memberof DocumentSettingsApiupdateDocumentSettings
     */
    documentSettingsUpdateRequest: DocumentSettingsUpdateRequest
}

export class ObjectDocumentSettingsApi {
    private api: ObservableDocumentSettingsApi

    public constructor(configuration: Configuration, requestFactory?: DocumentSettingsApiRequestFactory, responseProcessor?: DocumentSettingsApiResponseProcessor) {
        this.api = new ObservableDocumentSettingsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the settings for a specified document. 
     * Get Document Settings
     * @param param the request object
     */
    public getDocumentSettingsWithHttpInfo(param: DocumentSettingsApiGetDocumentSettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentSettingsResponse>> {
        return this.api.getDocumentSettingsWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * Retrieves the settings for a specified document. 
     * Get Document Settings
     * @param param the request object
     */
    public getDocumentSettings(param: DocumentSettingsApiGetDocumentSettingsRequest, options?: ConfigurationOptions): Promise<DocumentSettingsResponse> {
        return this.api.getDocumentSettings(param.documentId,  options).toPromise();
    }

    /**
     * Updates the settings for a specified document. 
     * Update Document Settings
     * @param param the request object
     */
    public updateDocumentSettingsWithHttpInfo(param: DocumentSettingsApiUpdateDocumentSettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentSettingsResponse>> {
        return this.api.updateDocumentSettingsWithHttpInfo(param.documentId, param.documentSettingsUpdateRequest,  options).toPromise();
    }

    /**
     * Updates the settings for a specified document. 
     * Update Document Settings
     * @param param the request object
     */
    public updateDocumentSettings(param: DocumentSettingsApiUpdateDocumentSettingsRequest, options?: ConfigurationOptions): Promise<DocumentSettingsResponse> {
        return this.api.updateDocumentSettings(param.documentId, param.documentSettingsUpdateRequest,  options).toPromise();
    }

}

import { ObservableFormsApi } from "./ObservableAPI";
import { FormsApiRequestFactory, FormsApiResponseProcessor} from "../apis/FormsApi";

export interface FormsApiListFormsRequest {
    /**
     * Specify how many forms to return. Default is 50 forms, maximum is 100 forms.
     * Minimum: 1
     * Defaults to: undefined
     * @type number
     * @memberof FormsApilistForms
     */
    count?: number
    /**
     * Specify which page of the dataset to return. 
     * Minimum: 1
     * Defaults to: undefined
     * @type number
     * @memberof FormsApilistForms
     */
    page?: number
    /**
     * Specify which status of the forms dataset to return.
     * Defaults to: undefined
     * @type Array&lt;&#39;draft&#39; | &#39;active&#39; | &#39;disabled&#39;&gt;
     * @memberof FormsApilistForms
     */
    status?: Array<'draft' | 'active' | 'disabled'>
    /**
     * Specify the form dataset order to return. 
     * Defaults to: undefined
     * @type &#39;name&#39; | &#39;responses&#39; | &#39;status&#39; | &#39;created_date&#39; | &#39;modified_date&#39;
     * @memberof FormsApilistForms
     */
    orderBy?: 'name' | 'responses' | 'status' | 'created_date' | 'modified_date'
    /**
     * Specify sorting the result-set in ascending or descending order.
     * Defaults to: undefined
     * @type boolean
     * @memberof FormsApilistForms
     */
    asc?: boolean
    /**
     * Specify the form name.
     * Defaults to: undefined
     * @type string
     * @memberof FormsApilistForms
     */
    name?: string
}

export class ObjectFormsApi {
    private api: ObservableFormsApi

    public constructor(configuration: Configuration, requestFactory?: FormsApiRequestFactory, responseProcessor?: FormsApiResponseProcessor) {
        this.api = new ObservableFormsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieve a paginated list of forms with optional filtering and sorting options.
     * List Forms
     * @param param the request object
     */
    public listFormsWithHttpInfo(param: FormsApiListFormsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<FormListResponse>> {
        return this.api.listFormsWithHttpInfo(param.count, param.page, param.status, param.orderBy, param.asc, param.name,  options).toPromise();
    }

    /**
     * Retrieve a paginated list of forms with optional filtering and sorting options.
     * List Forms
     * @param param the request object
     */
    public listForms(param: FormsApiListFormsRequest = {}, options?: ConfigurationOptions): Promise<FormListResponse> {
        return this.api.listForms(param.count, param.page, param.status, param.orderBy, param.asc, param.name,  options).toPromise();
    }

}

import { ObservableManageDocumentStatusApi } from "./ObservableAPI";
import { ManageDocumentStatusApiRequestFactory, ManageDocumentStatusApiResponseProcessor} from "../apis/ManageDocumentStatusApi";

export interface ManageDocumentStatusApiRevertDocumentToDraftRequest {
    /**
     * Specify document ID.
     * Defaults to: undefined
     * @type string
     * @memberof ManageDocumentStatusApirevertDocumentToDraft
     */
    documentId: string
}

export interface ManageDocumentStatusApiUpdateDocumentStatusRequest {
    /**
     * Specify document ID.
     * Defaults to: undefined
     * @type string
     * @memberof ManageDocumentStatusApiupdateDocumentStatus
     */
    documentId: string
    /**
     * The status to set and an optional note. Pass the numeric status code (&#x60;2&#x60; completed, &#x60;10&#x60; paid, &#x60;11&#x60; voided/expired, &#x60;12&#x60; declined) and, if needed, whether recipients are notified. 
     * @type DocumentStatusUpdateRequest
     * @memberof ManageDocumentStatusApiupdateDocumentStatus
     */
    documentStatusUpdateRequest: DocumentStatusUpdateRequest
}

export interface ManageDocumentStatusApiUpdateDocumentStatusWithUploadRequest {
    /**
     * Specify document ID.
     * Defaults to: undefined
     * @type string
     * @memberof ManageDocumentStatusApiupdateDocumentStatusWithUpload
     */
    documentId: string
    /**
     * Binary attachment file
     * Defaults to: undefined
     * @type HttpFile
     * @memberof ManageDocumentStatusApiupdateDocumentStatusWithUpload
     */
    file?: HttpFile
    /**
     * JSON as a multipart/form-data string.
     * Defaults to: undefined
     * @type DocumentStatusUpdateRequest
     * @memberof ManageDocumentStatusApiupdateDocumentStatusWithUpload
     */
    data?: DocumentStatusUpdateRequest
}

export class ObjectManageDocumentStatusApi {
    private api: ObservableManageDocumentStatusApi

    public constructor(configuration: Configuration, requestFactory?: ManageDocumentStatusApiRequestFactory, responseProcessor?: ManageDocumentStatusApiResponseProcessor) {
        this.api = new ObservableManageDocumentStatusApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Revert your document back to draft to continue editing it.  > 📘 Returning to Draft works for any document status except Removed.  ## After you move your document to the Draft status  - `Signature` and `Initials` fields are cleared. All other fields stay filled in. - Recipients are **not** notified that the document is back in Draft. - You\'ll need to resend the document so that recipients can sign the updated version. 
     * Move Document to Draft
     * @param param the request object
     */
    public revertDocumentToDraftWithHttpInfo(param: ManageDocumentStatusApiRevertDocumentToDraftRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentRevertToDraftResponse>> {
        return this.api.revertDocumentToDraftWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * Revert your document back to draft to continue editing it.  > 📘 Returning to Draft works for any document status except Removed.  ## After you move your document to the Draft status  - `Signature` and `Initials` fields are cleared. All other fields stay filled in. - Recipients are **not** notified that the document is back in Draft. - You\'ll need to resend the document so that recipients can sign the updated version. 
     * Move Document to Draft
     * @param param the request object
     */
    public revertDocumentToDraft(param: ManageDocumentStatusApiRevertDocumentToDraftRequest, options?: ConfigurationOptions): Promise<DocumentRevertToDraftResponse> {
        return this.api.revertDocumentToDraft(param.documentId,  options).toPromise();
    }

    /**
     * PandaDoc has eight document statuses, but you can manually set your document status to only four:  ### Document statuses  - Completed - `document.completed` - API code `2` - Expired - `document.voided` - code `11` - Paid - `document.paid` - code `10`. **Important**: You can only set it if you have a payment app connected. - Declined - `document.declined` - code `12`  > 🚧 Pass a numeric code for the corresponding document status, for example, `2` for `document.completed`.  Find more details in [\\[Editor 2.0\\] Manually change document status](https://support.pandadoc.com/en/articles/9714842-manually-change-document-status) topic.  | Current Status | To Completed: | To Expired: | To Paid: | To Declined: | |----------------|---------------|-------------|----------|--------------| | Draft          | YES           | NO          | YES      | YES          | | Approved       | NO            | NO          | NO       | NO           | | Sent           | YES           | YES         | NO       | YES          | | Viewed         | YES           | YES         | NO       | YES          | | Completed (Auto) | NO          | NO          | NO       | YES          | | Waithing for payment | NO      | NO          | YES      | YES          | | Paid           | NO            | NO          | NO       | NO           | | Expired        | YES           | NO          | YES      | YES          | | Declined       | YES           | NO          | YES      | NO           |  > ✅ - from `document.voided` to `document.paid` > > ❌ - from `document.paid` to `document.voided` 
     * Update Document Status
     * @param param the request object
     */
    public updateDocumentStatusWithHttpInfo(param: ManageDocumentStatusApiUpdateDocumentStatusRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.updateDocumentStatusWithHttpInfo(param.documentId, param.documentStatusUpdateRequest,  options).toPromise();
    }

    /**
     * PandaDoc has eight document statuses, but you can manually set your document status to only four:  ### Document statuses  - Completed - `document.completed` - API code `2` - Expired - `document.voided` - code `11` - Paid - `document.paid` - code `10`. **Important**: You can only set it if you have a payment app connected. - Declined - `document.declined` - code `12`  > 🚧 Pass a numeric code for the corresponding document status, for example, `2` for `document.completed`.  Find more details in [\\[Editor 2.0\\] Manually change document status](https://support.pandadoc.com/en/articles/9714842-manually-change-document-status) topic.  | Current Status | To Completed: | To Expired: | To Paid: | To Declined: | |----------------|---------------|-------------|----------|--------------| | Draft          | YES           | NO          | YES      | YES          | | Approved       | NO            | NO          | NO       | NO           | | Sent           | YES           | YES         | NO       | YES          | | Viewed         | YES           | YES         | NO       | YES          | | Completed (Auto) | NO          | NO          | NO       | YES          | | Waithing for payment | NO      | NO          | YES      | YES          | | Paid           | NO            | NO          | NO       | NO           | | Expired        | YES           | NO          | YES      | YES          | | Declined       | YES           | NO          | YES      | NO           |  > ✅ - from `document.voided` to `document.paid` > > ❌ - from `document.paid` to `document.voided` 
     * Update Document Status
     * @param param the request object
     */
    public updateDocumentStatus(param: ManageDocumentStatusApiUpdateDocumentStatusRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.updateDocumentStatus(param.documentId, param.documentStatusUpdateRequest,  options).toPromise();
    }

    /**
     * PandaDoc has eight document statuses, but you can manually set your document status to only four:  ### Document statuses  - Completed - `document.completed` - API code `2` - Expired - `document.voided` - code `11` - Paid - `document.paid` - code `10`. **Important**: You can only set it if you have a payment app connected. - Declined - `document.declined` - code `12`  > 🚧 Pass a numeric code for the corresponding document status, for example, `2` for `document.completed`.  Find more details in [\\[Editor 2.0\\] Manually change document status](https://support.pandadoc.com/en/articles/9714842-manually-change-document-status) topic.  | Current Status | To Completed: | To Expired: | To Paid: | To Declined: | |----------------|---------------|-------------|----------|--------------| | Draft          | YES           | NO          | YES      | YES          | | Approved       | NO            | NO          | NO       | NO           | | Sent           | YES           | YES         | NO       | YES          | | Viewed         | YES           | YES         | NO       | YES          | | Completed (Auto) | NO          | NO          | NO       | YES          | | Waithing for payment | NO      | NO          | YES      | YES          | | Paid           | NO            | NO          | NO       | NO           | | Expired        | YES           | NO          | YES      | YES          | | Declined       | YES           | NO          | YES      | NO           |  > ✅ - from `document.voided` to `document.paid` > > ❌ - from `document.paid` to `document.voided` 
     * Update Document Status with Upload
     * @param param the request object
     */
    public updateDocumentStatusWithUploadWithHttpInfo(param: ManageDocumentStatusApiUpdateDocumentStatusWithUploadRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.updateDocumentStatusWithUploadWithHttpInfo(param.documentId, param.file, param.data,  options).toPromise();
    }

    /**
     * PandaDoc has eight document statuses, but you can manually set your document status to only four:  ### Document statuses  - Completed - `document.completed` - API code `2` - Expired - `document.voided` - code `11` - Paid - `document.paid` - code `10`. **Important**: You can only set it if you have a payment app connected. - Declined - `document.declined` - code `12`  > 🚧 Pass a numeric code for the corresponding document status, for example, `2` for `document.completed`.  Find more details in [\\[Editor 2.0\\] Manually change document status](https://support.pandadoc.com/en/articles/9714842-manually-change-document-status) topic.  | Current Status | To Completed: | To Expired: | To Paid: | To Declined: | |----------------|---------------|-------------|----------|--------------| | Draft          | YES           | NO          | YES      | YES          | | Approved       | NO            | NO          | NO       | NO           | | Sent           | YES           | YES         | NO       | YES          | | Viewed         | YES           | YES         | NO       | YES          | | Completed (Auto) | NO          | NO          | NO       | YES          | | Waithing for payment | NO      | NO          | YES      | YES          | | Paid           | NO            | NO          | NO       | NO           | | Expired        | YES           | NO          | YES      | YES          | | Declined       | YES           | NO          | YES      | NO           |  > ✅ - from `document.voided` to `document.paid` > > ❌ - from `document.paid` to `document.voided` 
     * Update Document Status with Upload
     * @param param the request object
     */
    public updateDocumentStatusWithUpload(param: ManageDocumentStatusApiUpdateDocumentStatusWithUploadRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.updateDocumentStatusWithUpload(param.documentId, param.file, param.data,  options).toPromise();
    }

}

import { ObservableMembersApi } from "./ObservableAPI";
import { MembersApiRequestFactory, MembersApiResponseProcessor} from "../apis/MembersApi";

export interface MembersApiCreateMemberRequest {
    /**
     * Workspace id. 
     * Defaults to: undefined
     * @type string
     * @memberof MembersApicreateMember
     */
    workspaceId: string
    /**
     * The existing user to add to the workspace and the role to grant.
     * @type MemberCreateRequest
     * @memberof MembersApicreateMember
     */
    memberCreateRequest: MemberCreateRequest
    /**
     * Send a confirmation email to the user that was added to workspace(s).
     * Defaults to: undefined
     * @type boolean
     * @memberof MembersApicreateMember
     */
    notifyUser?: boolean
    /**
     * Send a confirmation email to all workspace admins indicating that the user has been added to the workspace.
     * Defaults to: undefined
     * @type boolean
     * @memberof MembersApicreateMember
     */
    notifyWsAdmins?: boolean
}

export interface MembersApiCreateMemberTokenRequest {
    /**
     * Member id.
     * Defaults to: undefined
     * @type string
     * @memberof MembersApicreateMemberToken
     */
    memberId: string
    /**
     * Optional token settings, such as a custom lifetime in seconds.
     * @type MemberTokenCreateRequest
     * @memberof MembersApicreateMemberToken
     */
    memberTokenCreateRequest?: MemberTokenCreateRequest
}

export interface MembersApiDeleteMemberRequest {
    /**
     * Workspace id. 
     * Defaults to: undefined
     * @type string
     * @memberof MembersApideleteMember
     */
    workspaceId: string
    /**
     * Member id
     * Defaults to: undefined
     * @type string
     * @memberof MembersApideleteMember
     */
    memberId: string
}

export interface MembersApiDetailsCurrentMemberRequest {
}

export interface MembersApiDetailsMemberRequest {
    /**
     * Membership id. 
     * Defaults to: undefined
     * @type string
     * @memberof MembersApidetailsMember
     */
    memberId: string
}

export interface MembersApiListMembersRequest {
}

export interface MembersApiUpdateMemberRoleRequest {
    /**
     * Workspace id. 
     * Defaults to: undefined
     * @type string
     * @memberof MembersApiupdateMemberRole
     */
    workspaceId: string
    /**
     * Member id.
     * Defaults to: undefined
     * @type string
     * @memberof MembersApiupdateMemberRole
     */
    memberId: string
    /**
     * The new role to assign to the workspace member.
     * @type MemberRoleUpdateRequest
     * @memberof MembersApiupdateMemberRole
     */
    memberRoleUpdateRequest: MemberRoleUpdateRequest
}

export class ObjectMembersApi {
    private api: ObservableMembersApi

    public constructor(configuration: Configuration, requestFactory?: MembersApiRequestFactory, responseProcessor?: MembersApiResponseProcessor) {
        this.api = new ObservableMembersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Add an existing user to a workspace. - You must be an organization admin or a workspace admin to add members. 
     * Create Workspace Member
     * @param param the request object
     */
    public createMemberWithHttpInfo(param: MembersApiCreateMemberRequest, options?: ConfigurationOptions): Promise<HttpInfo<MemberCreateResponse>> {
        return this.api.createMemberWithHttpInfo(param.workspaceId, param.memberCreateRequest, param.notifyUser, param.notifyWsAdmins,  options).toPromise();
    }

    /**
     * Add an existing user to a workspace. - You must be an organization admin or a workspace admin to add members. 
     * Create Workspace Member
     * @param param the request object
     */
    public createMember(param: MembersApiCreateMemberRequest, options?: ConfigurationOptions): Promise<MemberCreateResponse> {
        return this.api.createMember(param.workspaceId, param.memberCreateRequest, param.notifyUser, param.notifyWsAdmins,  options).toPromise();
    }

    /**
     * > 🚧  >  > This endpoint is only exposed upon request. Please reach out to your Account Manager to get access.  > 📘  >  > Make sure you\'re using Public API keys generated by Org Admin, otherwise you\'ll receive a 403 response. 
     * Create Member Token
     * @param param the request object
     */
    public createMemberTokenWithHttpInfo(param: MembersApiCreateMemberTokenRequest, options?: ConfigurationOptions): Promise<HttpInfo<MemberTokenCreateResponse>> {
        return this.api.createMemberTokenWithHttpInfo(param.memberId, param.memberTokenCreateRequest,  options).toPromise();
    }

    /**
     * > 🚧  >  > This endpoint is only exposed upon request. Please reach out to your Account Manager to get access.  > 📘  >  > Make sure you\'re using Public API keys generated by Org Admin, otherwise you\'ll receive a 403 response. 
     * Create Member Token
     * @param param the request object
     */
    public createMemberToken(param: MembersApiCreateMemberTokenRequest, options?: ConfigurationOptions): Promise<MemberTokenCreateResponse> {
        return this.api.createMemberToken(param.memberId, param.memberTokenCreateRequest,  options).toPromise();
    }

    /**
     * This operation removes a specified member from a workspace by providing the workspace ID and member ID.
     * Delete Workspace Member
     * @param param the request object
     */
    public deleteMemberWithHttpInfo(param: MembersApiDeleteMemberRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteMemberWithHttpInfo(param.workspaceId, param.memberId,  options).toPromise();
    }

    /**
     * This operation removes a specified member from a workspace by providing the workspace ID and member ID.
     * Delete Workspace Member
     * @param param the request object
     */
    public deleteMember(param: MembersApiDeleteMemberRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteMember(param.workspaceId, param.memberId,  options).toPromise();
    }

    /**
     * Returns the member details of the current user (the owner of the API key).  **User** - is an account with a license in the Organization.   **Member** - is a User with a predefined Role in the Workspace.  | Parameter | Description | |---|---| | `user_id` | A unique identifier of the `user` in the **organization** | | `membership_id` | A unique identifier of the `user` in the **workspace** | | `email` | A user email address | | `first_name` | A user\'s first name | | `last_name` | A user\'s last name | | `is_active` | A boolean value that identifies if a member is active and not blocked | | `workspace` | A unique identifier of the user\'s current active workspace | | `workspace_name` | A name of the user\'s current active workspace | | `email_verified` | A boolean value that identifies if the email is verified | | `role` | A member\'s role in the workspace | | `user_license` | A user license in the organization:  <br/>`Full (Standard)`;  <br/>`Read-only`;  <br/>`eSignature`;  <br/>`Guest`;  <br/>`Creator` | | `date_created` | A date when a member was added to the workspace | | `date_modified` | Last modified date of a member | 
     * Get Current Member Details
     * @param param the request object
     */
    public detailsCurrentMemberWithHttpInfo(param: MembersApiDetailsCurrentMemberRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<MemberDetailsResponse>> {
        return this.api.detailsCurrentMemberWithHttpInfo( options).toPromise();
    }

    /**
     * Returns the member details of the current user (the owner of the API key).  **User** - is an account with a license in the Organization.   **Member** - is a User with a predefined Role in the Workspace.  | Parameter | Description | |---|---| | `user_id` | A unique identifier of the `user` in the **organization** | | `membership_id` | A unique identifier of the `user` in the **workspace** | | `email` | A user email address | | `first_name` | A user\'s first name | | `last_name` | A user\'s last name | | `is_active` | A boolean value that identifies if a member is active and not blocked | | `workspace` | A unique identifier of the user\'s current active workspace | | `workspace_name` | A name of the user\'s current active workspace | | `email_verified` | A boolean value that identifies if the email is verified | | `role` | A member\'s role in the workspace | | `user_license` | A user license in the organization:  <br/>`Full (Standard)`;  <br/>`Read-only`;  <br/>`eSignature`;  <br/>`Guest`;  <br/>`Creator` | | `date_created` | A date when a member was added to the workspace | | `date_modified` | Last modified date of a member | 
     * Get Current Member Details
     * @param param the request object
     */
    public detailsCurrentMember(param: MembersApiDetailsCurrentMemberRequest = {}, options?: ConfigurationOptions): Promise<MemberDetailsResponse> {
        return this.api.detailsCurrentMember( options).toPromise();
    }

    /**
     * A method to retrieve a member\'s details by ID.  **User** - is an account with a license in the Organization.   **Member** - is a User with a predefined Role in the Workspace.  | Parameter | Description | |---|---| | `user_id` | A unique identifier of the `user` in the **organization** | | `membership_id` | A unique identifier of the `user` in the **workspace** | | `email` | A user email address | | `first_name` | A user\'s first name | | `last_name` | A user\'s last name | | `is_active` | A boolean value that identifies if a member is active and not blocked | | `workspace` | A unique identifier of the user\'s current active workspace | | `workspace_name` | A name of the user\'s current active workspace | | `email_verified` | A boolean value that identifies if the email is verified | | `role` | A member\'s role in the workspace | | `user_license` | A user license in the organization:  <br/>`Full (Standard)`;  <br/>`Read-only`;  <br/>`eSignature`;  <br/>`Guest`;  <br/>`Creator` | | `date_created` | A date when a member was added to the workspace | | `date_modified` | Last modified date of a member | 
     * Get Member Details
     * @param param the request object
     */
    public detailsMemberWithHttpInfo(param: MembersApiDetailsMemberRequest, options?: ConfigurationOptions): Promise<HttpInfo<MemberDetailsResponse>> {
        return this.api.detailsMemberWithHttpInfo(param.memberId,  options).toPromise();
    }

    /**
     * A method to retrieve a member\'s details by ID.  **User** - is an account with a license in the Organization.   **Member** - is a User with a predefined Role in the Workspace.  | Parameter | Description | |---|---| | `user_id` | A unique identifier of the `user` in the **organization** | | `membership_id` | A unique identifier of the `user` in the **workspace** | | `email` | A user email address | | `first_name` | A user\'s first name | | `last_name` | A user\'s last name | | `is_active` | A boolean value that identifies if a member is active and not blocked | | `workspace` | A unique identifier of the user\'s current active workspace | | `workspace_name` | A name of the user\'s current active workspace | | `email_verified` | A boolean value that identifies if the email is verified | | `role` | A member\'s role in the workspace | | `user_license` | A user license in the organization:  <br/>`Full (Standard)`;  <br/>`Read-only`;  <br/>`eSignature`;  <br/>`Guest`;  <br/>`Creator` | | `date_created` | A date when a member was added to the workspace | | `date_modified` | Last modified date of a member | 
     * Get Member Details
     * @param param the request object
     */
    public detailsMember(param: MembersApiDetailsMemberRequest, options?: ConfigurationOptions): Promise<MemberDetailsResponse> {
        return this.api.detailsMember(param.memberId,  options).toPromise();
    }

    /**
     * Retrieve all members details of the workspace implied by the OAuth token or API key.\\ For each member, the `workspace` parameter shows their active workspace, that is the workspace they are currently working in.\\ This means the `workspace` value can differ from the workspace implied by your API key. 
     * List Members
     * @param param the request object
     */
    public listMembersWithHttpInfo(param: MembersApiListMembersRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<MemberListResponse>> {
        return this.api.listMembersWithHttpInfo( options).toPromise();
    }

    /**
     * Retrieve all members details of the workspace implied by the OAuth token or API key.\\ For each member, the `workspace` parameter shows their active workspace, that is the workspace they are currently working in.\\ This means the `workspace` value can differ from the workspace implied by your API key. 
     * List Members
     * @param param the request object
     */
    public listMembers(param: MembersApiListMembersRequest = {}, options?: ConfigurationOptions): Promise<MemberListResponse> {
        return this.api.listMembers( options).toPromise();
    }

    /**
     * Change the role of an existing workspace member.  - You must be an organization admin, a workspace admin, or hold a role with permission to edit member roles to call this endpoint. - The `role` field accepts either a built-in role name (`Admin`, `Manager`, `Member`, `Collaborator`) or the name of a custom role defined for the workspace. - The role of the workspace owner cannot be changed. - The role of the last member with admin privileges in the workspace cannot be changed. - When a member with a `Guest` license is promoted to any non-`Collaborator` role, the user\'s license is automatically upgraded to `Full (Standard)`. If the organization has no free seats available, an additional seat is purchased. 
     * Update Workspace Member Role
     * @param param the request object
     */
    public updateMemberRoleWithHttpInfo(param: MembersApiUpdateMemberRoleRequest, options?: ConfigurationOptions): Promise<HttpInfo<MemberRoleUpdateResponse>> {
        return this.api.updateMemberRoleWithHttpInfo(param.workspaceId, param.memberId, param.memberRoleUpdateRequest,  options).toPromise();
    }

    /**
     * Change the role of an existing workspace member.  - You must be an organization admin, a workspace admin, or hold a role with permission to edit member roles to call this endpoint. - The `role` field accepts either a built-in role name (`Admin`, `Manager`, `Member`, `Collaborator`) or the name of a custom role defined for the workspace. - The role of the workspace owner cannot be changed. - The role of the last member with admin privileges in the workspace cannot be changed. - When a member with a `Guest` license is promoted to any non-`Collaborator` role, the user\'s license is automatically upgraded to `Full (Standard)`. If the organization has no free seats available, an additional seat is purchased. 
     * Update Workspace Member Role
     * @param param the request object
     */
    public updateMemberRole(param: MembersApiUpdateMemberRoleRequest, options?: ConfigurationOptions): Promise<MemberRoleUpdateResponse> {
        return this.api.updateMemberRole(param.workspaceId, param.memberId, param.memberRoleUpdateRequest,  options).toPromise();
    }

}

import { ObservableNotaryApi } from "./ObservableAPI";
import { NotaryApiRequestFactory, NotaryApiResponseProcessor} from "../apis/NotaryApi";

export interface NotaryApiCreateNotarizationRequestRequest {
    /**
     * The notarization request to create, including the source document, invitees and an optional in-house notary.
     * @type NotarizationCreateRequest
     * @memberof NotaryApicreateNotarizationRequest
     */
    notarizationCreateRequest: NotarizationCreateRequest
}

export interface NotaryApiDeleteNotarizationRequestRequest {
    /**
     * Notarization Request ID.
     * Defaults to: undefined
     * @type string
     * @memberof NotaryApideleteNotarizationRequest
     */
    sessionRequestId: string
}

export interface NotaryApiDetailsNotarizationRequestRequest {
    /**
     * Notarization Request ID.
     * Defaults to: undefined
     * @type string
     * @memberof NotaryApidetailsNotarizationRequest
     */
    sessionRequestId: string
}

export interface NotaryApiListNotariesRequest {
    /**
     * Filter by status (comma-separated values supported). Valid values are INVITED, UNDER_REVIEW, ACTIVE, REJECTED, INACTIVE
     * Defaults to: undefined
     * @type Array&lt;&#39;INVITED&#39; | &#39;UNDER_REVIEW&#39; | &#39;ACTIVE&#39; | &#39;REJECTED&#39; | &#39;INACTIVE&#39;&gt;
     * @memberof NotaryApilistNotaries
     */
    status?: Array<'INVITED' | 'UNDER_REVIEW' | 'ACTIVE' | 'REJECTED' | 'INACTIVE'>
    /**
     * Filter by commission state (comma-separated values supported)
     * Defaults to: undefined
     * @type Array&lt;string&gt;
     * @memberof NotaryApilistNotaries
     */
    commissionState?: Array<string>
    /**
     * Number of results to skip
     * Defaults to: 0
     * @type number
     * @memberof NotaryApilistNotaries
     */
    offset?: number
    /**
     * Maximum number of results to return
     * Maximum: 100
     * Defaults to: 50
     * @type number
     * @memberof NotaryApilistNotaries
     */
    limit?: number
    /**
     * Sort by name, email, or status (default is email). Use a - prefix for descending order (e.g., -email) 
     * Defaults to: &#39;email&#39;
     * @type &#39;email&#39; | &#39;-email&#39; | &#39;status&#39; | &#39;-status&#39; | &#39;name&#39; | &#39;-name&#39;
     * @memberof NotaryApilistNotaries
     */
    orderBy?: 'email' | '-email' | 'status' | '-status' | 'name' | '-name'
}

export interface NotaryApiListNotarizationRequestsRequest {
    /**
     * Filter by status (comma-separated values supported).
     * Defaults to: undefined
     * @type Array&lt;&#39;DRAFT&#39; | &#39;SENT&#39; | &#39;WAITING_FOR_NOTARY&#39; | &#39;ACCEPTED&#39; | &#39;LIVE&#39; | &#39;COMPLETED&#39; | &#39;INCOMPLETE&#39; | &#39;CANCELLED&#39;&gt;
     * @memberof NotaryApilistNotarizationRequests
     */
    status?: Array<'DRAFT' | 'SENT' | 'WAITING_FOR_NOTARY' | 'ACCEPTED' | 'LIVE' | 'COMPLETED' | 'INCOMPLETE' | 'CANCELLED'>
    /**
     * Filter by creator user ID (comma-separated values supported).
     * Defaults to: undefined
     * @type Array&lt;string&gt;
     * @memberof NotaryApilistNotarizationRequests
     */
    createdByUserId?: Array<string>
    /**
     * Filter by document ID (comma-separated values supported).
     * Defaults to: undefined
     * @type Array&lt;string&gt;
     * @memberof NotaryApilistNotarizationRequests
     */
    documentId?: Array<string>
    /**
     * Number of results to skip.
     * Minimum: 0
     * Defaults to: 0
     * @type number
     * @memberof NotaryApilistNotarizationRequests
     */
    offset?: number
    /**
     * Maximum number of results to return.
     * Minimum: 1
     * Maximum: 100
     * Defaults to: 50
     * @type number
     * @memberof NotaryApilistNotarizationRequests
     */
    limit?: number
    /**
     * Sort field. Use a &#x60;-&#x60; prefix for descending order (e.g., &#x60;-date_created&#x60;). When omitted, results are sorted by &#x60;date_created&#x60; ascending (oldest first). 
     * Defaults to: &#39;date_created&#39;
     * @type &#39;status&#39; | &#39;-status&#39; | &#39;date_created&#39; | &#39;-date_created&#39; | &#39;date_completed&#39; | &#39;-date_completed&#39;
     * @memberof NotaryApilistNotarizationRequests
     */
    orderBy?: 'status' | '-status' | 'date_created' | '-date_created' | 'date_completed' | '-date_completed'
}

export class ObjectNotaryApi {
    private api: ObservableNotaryApi

    public constructor(configuration: Configuration, requestFactory?: NotaryApiRequestFactory, responseProcessor?: NotaryApiResponseProcessor) {
        this.api = new ObservableNotaryApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a notarization request to connect with a notary and complete online notarizations for your signers within minutes.  > 🚧 **Important:** This endpoint supports only documents in draft status.  ## Prerequisites  > 🚧 Before you start >  > Ensure the following before creating a notarization request: >  > - Install the Notary On-Demand or Notary add-on > - Create a document for notarization and get its `document_id`. To create a document, use the [Create Document from Template](https://developers.pandadoc.com/reference/create-document) or [Create Document from File Upload](https://developers.pandadoc.com/reference/create-document-from-upload) endpoint.  ## Request Details  For the notarization request, include in the request body:  - `document_id` - At least one `invitees`, specifying their `email`, `first_name`, and `last_name` - Optionally, include a `message` for your signers - Optionally, using `disable_invitees_notifications` you can disable all notifications for invitees including email with invitation for notarization. This is useful when you are using alternative delivery methods. - If in-house notary must be assigned to this request, include the `notary` object with the notary\'s `id`, `scheduled_at` timestamp, and an optional `message` for the notary  After the API call is executed, your signers will receive an email invitation for notarization. Alternatively, you can directly share the `notarization_link` with your signers, which is available in the 201 response body.  Upon successful notarization, you will receive an email with a link to the notarized document.  ## Usage Tips  > 📘 Best Practices >  > - Ensure that signers are added as both invitees in the request body and recipients in the document to avoid inconveniences during notary sessions > - Signers will receive an email with a notary link upon a successful API call; this link is also in the 201 response > - In case if notary is not specified in the request, signers will use the link to connect with commissioned online notaries, available Mon-Fri, 9 AM - 9 PM Central Time, typically responding within 2 minutes > - If notary is specified, signers will use the link to connect with your in-house notary at the scheduled time  ## Limits  A maximum of 100 API calls per minute is permitted. Exceeding this limit triggers a 429 Too Many Requests error.  ## Troubleshooting  **Solutions for 4xx Response Codes:**  - **403 Forbidden (Inactive Add-on)**: Ensure the Notary On-Demand or Notary add-on is installed - **403 Forbidden (Transactions Limit)**: Purchase additional transactions either through the Notary UI or by contacting the Sales team - **429 Too Many Requests**: If you hit the limit, hold your API calls, then send them after waiting for the retry time  > 📘 To learn more about PandaDoc Notary On-Demand, visit our [website](https://notary.pandadoc.com/notary-on-demand/). 
     * Create Notarization Request
     * @param param the request object
     */
    public createNotarizationRequestWithHttpInfo(param: NotaryApiCreateNotarizationRequestRequest, options?: ConfigurationOptions): Promise<HttpInfo<NotarizationCreateResponse>> {
        return this.api.createNotarizationRequestWithHttpInfo(param.notarizationCreateRequest,  options).toPromise();
    }

    /**
     * Create a notarization request to connect with a notary and complete online notarizations for your signers within minutes.  > 🚧 **Important:** This endpoint supports only documents in draft status.  ## Prerequisites  > 🚧 Before you start >  > Ensure the following before creating a notarization request: >  > - Install the Notary On-Demand or Notary add-on > - Create a document for notarization and get its `document_id`. To create a document, use the [Create Document from Template](https://developers.pandadoc.com/reference/create-document) or [Create Document from File Upload](https://developers.pandadoc.com/reference/create-document-from-upload) endpoint.  ## Request Details  For the notarization request, include in the request body:  - `document_id` - At least one `invitees`, specifying their `email`, `first_name`, and `last_name` - Optionally, include a `message` for your signers - Optionally, using `disable_invitees_notifications` you can disable all notifications for invitees including email with invitation for notarization. This is useful when you are using alternative delivery methods. - If in-house notary must be assigned to this request, include the `notary` object with the notary\'s `id`, `scheduled_at` timestamp, and an optional `message` for the notary  After the API call is executed, your signers will receive an email invitation for notarization. Alternatively, you can directly share the `notarization_link` with your signers, which is available in the 201 response body.  Upon successful notarization, you will receive an email with a link to the notarized document.  ## Usage Tips  > 📘 Best Practices >  > - Ensure that signers are added as both invitees in the request body and recipients in the document to avoid inconveniences during notary sessions > - Signers will receive an email with a notary link upon a successful API call; this link is also in the 201 response > - In case if notary is not specified in the request, signers will use the link to connect with commissioned online notaries, available Mon-Fri, 9 AM - 9 PM Central Time, typically responding within 2 minutes > - If notary is specified, signers will use the link to connect with your in-house notary at the scheduled time  ## Limits  A maximum of 100 API calls per minute is permitted. Exceeding this limit triggers a 429 Too Many Requests error.  ## Troubleshooting  **Solutions for 4xx Response Codes:**  - **403 Forbidden (Inactive Add-on)**: Ensure the Notary On-Demand or Notary add-on is installed - **403 Forbidden (Transactions Limit)**: Purchase additional transactions either through the Notary UI or by contacting the Sales team - **429 Too Many Requests**: If you hit the limit, hold your API calls, then send them after waiting for the retry time  > 📘 To learn more about PandaDoc Notary On-Demand, visit our [website](https://notary.pandadoc.com/notary-on-demand/). 
     * Create Notarization Request
     * @param param the request object
     */
    public createNotarizationRequest(param: NotaryApiCreateNotarizationRequestRequest, options?: ConfigurationOptions): Promise<NotarizationCreateResponse> {
        return this.api.createNotarizationRequest(param.notarizationCreateRequest,  options).toPromise();
    }

    /**
     * Use this method to delete a notarization request. Once notarization request is deleted it cannot be restored.  > 🚧 Notarization Request status >  > You can only delete a notarization request in status \'SENT\', \'WAITING_FOR_NOTARY\' or \'INCOMPLETE\'.  > If the notarization request is in any other status, the request will return a 400 Bad Request error.  By default all invitees will receive email notification about deletion of the notarization request.  If you want to disable this notification, you can use the `disable_invitees_notifications` parameter when creating request (see [Create Notarization Request](https://developers.pandadoc.com/reference/create-notarization-request)). 
     * Delete Notarization Request
     * @param param the request object
     */
    public deleteNotarizationRequestWithHttpInfo(param: NotaryApiDeleteNotarizationRequestRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteNotarizationRequestWithHttpInfo(param.sessionRequestId,  options).toPromise();
    }

    /**
     * Use this method to delete a notarization request. Once notarization request is deleted it cannot be restored.  > 🚧 Notarization Request status >  > You can only delete a notarization request in status \'SENT\', \'WAITING_FOR_NOTARY\' or \'INCOMPLETE\'.  > If the notarization request is in any other status, the request will return a 400 Bad Request error.  By default all invitees will receive email notification about deletion of the notarization request.  If you want to disable this notification, you can use the `disable_invitees_notifications` parameter when creating request (see [Create Notarization Request](https://developers.pandadoc.com/reference/create-notarization-request)). 
     * Delete Notarization Request
     * @param param the request object
     */
    public deleteNotarizationRequest(param: NotaryApiDeleteNotarizationRequestRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteNotarizationRequest(param.sessionRequestId,  options).toPromise();
    }

    /**
     * Get details about a notarization request by its `id`.  Details include:  - Basic notarization request information (status, creator, invitees). - Signed documents information with links for downloading. - Notarization session recording information with link for downloading. - Timestamps associated with a notarization request. - Termination reason and details when the notarization session was not completed successfully.  ## Available Notarization Request Statuses  The following is a complete list of all possible notarization request statuses returned:  | Notarization Request Status | Status Description                                                                                                 | | :-------------------------- | :----------------------------------------------------------------------------------------------------------------- | | SENT                        | Notarization request has been created. Invitees are notified and can start the process of finding a notary.        | | WAITING_FOR_NOTARY          | One of the invitees initialised the process of finding a notary.                                                   | | ACCEPTED                    | Notarization request has been accepted by the notary. At this time nobody has joined the notarization session yet. | | LIVE                        | Notarization session has started.                                                                                  | | COMPLETED                   | Notarization session is finished. Documents have been successfully signed and ready for downloading.               | | INCOMPLETE                  | Notarization session has started but was not completed successfully.                                               |  ## Signed documents  Signed documents are the documents that were successfully signed during the notarization session. The signed document\'s info is available only if the notarization request has `COMPLETED` status, otherwise the returned list will be empty.    In case you uploaded several documents for notarization then the `signed_documents` list will contain links for downloading for each document separately (with `SINGLE` document type) and link for the combined document (with `COMBINED` document type accordingly).  ## Recording  Recording is the video of the notarization session. The recording info is available only if the notarization request has `COMPLETED` status and recording is available, otherwise the returned object will be empty.  > 📘 Links expire in 1 hour >  > **Note**: The signed document and recording links expire in 1 hour. After this time it will be not possible to download files using the returned urls. In this case you need to call endpoint again since each request generates a new link.  ## Limits  A maximum of 100 API calls per minute is permitted. Exceeding this limit triggers a 429 Too Many Requests error. 
     * Get Notarization Request Details
     * @param param the request object
     */
    public detailsNotarizationRequestWithHttpInfo(param: NotaryApiDetailsNotarizationRequestRequest, options?: ConfigurationOptions): Promise<HttpInfo<NotarizationRequestDetailsResponse>> {
        return this.api.detailsNotarizationRequestWithHttpInfo(param.sessionRequestId,  options).toPromise();
    }

    /**
     * Get details about a notarization request by its `id`.  Details include:  - Basic notarization request information (status, creator, invitees). - Signed documents information with links for downloading. - Notarization session recording information with link for downloading. - Timestamps associated with a notarization request. - Termination reason and details when the notarization session was not completed successfully.  ## Available Notarization Request Statuses  The following is a complete list of all possible notarization request statuses returned:  | Notarization Request Status | Status Description                                                                                                 | | :-------------------------- | :----------------------------------------------------------------------------------------------------------------- | | SENT                        | Notarization request has been created. Invitees are notified and can start the process of finding a notary.        | | WAITING_FOR_NOTARY          | One of the invitees initialised the process of finding a notary.                                                   | | ACCEPTED                    | Notarization request has been accepted by the notary. At this time nobody has joined the notarization session yet. | | LIVE                        | Notarization session has started.                                                                                  | | COMPLETED                   | Notarization session is finished. Documents have been successfully signed and ready for downloading.               | | INCOMPLETE                  | Notarization session has started but was not completed successfully.                                               |  ## Signed documents  Signed documents are the documents that were successfully signed during the notarization session. The signed document\'s info is available only if the notarization request has `COMPLETED` status, otherwise the returned list will be empty.    In case you uploaded several documents for notarization then the `signed_documents` list will contain links for downloading for each document separately (with `SINGLE` document type) and link for the combined document (with `COMBINED` document type accordingly).  ## Recording  Recording is the video of the notarization session. The recording info is available only if the notarization request has `COMPLETED` status and recording is available, otherwise the returned object will be empty.  > 📘 Links expire in 1 hour >  > **Note**: The signed document and recording links expire in 1 hour. After this time it will be not possible to download files using the returned urls. In this case you need to call endpoint again since each request generates a new link.  ## Limits  A maximum of 100 API calls per minute is permitted. Exceeding this limit triggers a 429 Too Many Requests error. 
     * Get Notarization Request Details
     * @param param the request object
     */
    public detailsNotarizationRequest(param: NotaryApiDetailsNotarizationRequestRequest, options?: ConfigurationOptions): Promise<NotarizationRequestDetailsResponse> {
        return this.api.detailsNotarizationRequest(param.sessionRequestId,  options).toPromise();
    }

    /**
     * Retrieve a list of notaries associated with your organization.  ## Important Notes  - At the moment, notaries can be added to organization only manually through the PandaDoc Notary UI.  - Organization must have Notary addon enabled to use this endpoint 
     * List Notaries
     * @param param the request object
     */
    public listNotariesWithHttpInfo(param: NotaryApiListNotariesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<NotaryListResponse>> {
        return this.api.listNotariesWithHttpInfo(param.status, param.commissionState, param.offset, param.limit, param.orderBy,  options).toPromise();
    }

    /**
     * Retrieve a list of notaries associated with your organization.  ## Important Notes  - At the moment, notaries can be added to organization only manually through the PandaDoc Notary UI.  - Organization must have Notary addon enabled to use this endpoint 
     * List Notaries
     * @param param the request object
     */
    public listNotaries(param: NotaryApiListNotariesRequest = {}, options?: ConfigurationOptions): Promise<NotaryListResponse> {
        return this.api.listNotaries(param.status, param.commissionState, param.offset, param.limit, param.orderBy,  options).toPromise();
    }

    /**
     * Retrieve a paginated list of notarization requests for your organization.  Results can be filtered by status, creator, or document, and sorted by status or by the request\'s creation or completion dates.  ## Permissions  > 🔒 **Requirements** > > - The **Notary On-Demand** or **Notary** add-on must be enabled for your organization. Without an active add-on, the endpoint returns `403 Forbidden`. > - The request is executed with the permissions of the API key owner. By default, the response only includes notarization requests created by the API key owner. To list notarization requests created by any user in the organization, the API key owner must have the **Can view any notarization request** permission.  ## Limits  A maximum of 100 API calls per minute is permitted. Exceeding this limit triggers a 429 Too Many Requests error. 
     * List Notarization Requests
     * @param param the request object
     */
    public listNotarizationRequestsWithHttpInfo(param: NotaryApiListNotarizationRequestsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<NotarizationRequestListResponse>> {
        return this.api.listNotarizationRequestsWithHttpInfo(param.status, param.createdByUserId, param.documentId, param.offset, param.limit, param.orderBy,  options).toPromise();
    }

    /**
     * Retrieve a paginated list of notarization requests for your organization.  Results can be filtered by status, creator, or document, and sorted by status or by the request\'s creation or completion dates.  ## Permissions  > 🔒 **Requirements** > > - The **Notary On-Demand** or **Notary** add-on must be enabled for your organization. Without an active add-on, the endpoint returns `403 Forbidden`. > - The request is executed with the permissions of the API key owner. By default, the response only includes notarization requests created by the API key owner. To list notarization requests created by any user in the organization, the API key owner must have the **Can view any notarization request** permission.  ## Limits  A maximum of 100 API calls per minute is permitted. Exceeding this limit triggers a 429 Too Many Requests error. 
     * List Notarization Requests
     * @param param the request object
     */
    public listNotarizationRequests(param: NotaryApiListNotarizationRequestsRequest = {}, options?: ConfigurationOptions): Promise<NotarizationRequestListResponse> {
        return this.api.listNotarizationRequests(param.status, param.createdByUserId, param.documentId, param.offset, param.limit, param.orderBy,  options).toPromise();
    }

}

import { ObservableProductCatalogApi } from "./ObservableAPI";
import { ProductCatalogApiRequestFactory, ProductCatalogApiResponseProcessor} from "../apis/ProductCatalogApi";

export interface ProductCatalogApiCreateCatalogItemRequest {
    /**
     * Catalog item to create: a regular item with its images, custom fields and price configuration, or a bundle that groups other items in &#x60;bundle_items&#x60;. 
     * @type ProductCatalogItemRequest
     * @memberof ProductCatalogApicreateCatalogItem
     */
    productCatalogItemRequest: ProductCatalogItemRequest
}

export interface ProductCatalogApiDeleteCatalogItemRequest {
    /**
     * Catalog item UUID
     * Defaults to: undefined
     * @type string
     * @memberof ProductCatalogApideleteCatalogItem
     */
    itemUuid: string
}

export interface ProductCatalogApiGetCatalogItemRequest {
    /**
     * Catalog item UUID
     * Defaults to: undefined
     * @type string
     * @memberof ProductCatalogApigetCatalogItem
     */
    itemUuid: string
}

export interface ProductCatalogApiSearchCatalogItemsRequest {
    /**
     * Page number.
     * Defaults to: undefined
     * @type number
     * @memberof ProductCatalogApisearchCatalogItems
     */
    page?: number
    /**
     * Items per page.
     * Defaults to: undefined
     * @type number
     * @memberof ProductCatalogApisearchCatalogItems
     */
    perPage?: number
    /**
     * Search query. Searches the following fields: Title, SKU, description, category name, custom fields name and value. 
     * Defaults to: undefined
     * @type string
     * @memberof ProductCatalogApisearchCatalogItems
     */
    query?: string
    /**
     * Ordering principle for displaying search results. 
     * Defaults to: undefined
     * @type &#39;sku&#39; | &#39;-sku&#39; | &#39;title&#39; | &#39;-title&#39; | &#39;price&#39; | &#39;-price&#39; | &#39;date_modified&#39; | &#39;-date_modified&#39;
     * @memberof ProductCatalogApisearchCatalogItems
     */
    orderBy?: 'sku' | '-sku' | 'title' | '-title' | 'price' | '-price' | 'date_modified' | '-date_modified'
    /**
     * Filter by catalog item types.
     * Defaults to: undefined
     * @type Array&lt;ProductCatalogTypeEnum&gt;
     * @memberof ProductCatalogApisearchCatalogItems
     */
    types?: Array<ProductCatalogTypeEnum>
    /**
     * Filter by billing types.
     * Defaults to: undefined
     * @type Array&lt;&#39;one_time&#39; | &#39;recurring&#39;&gt;
     * @memberof ProductCatalogApisearchCatalogItems
     */
    billingTypes?: Array<'one_time' | 'recurring'>
    /**
     * A list of item uuids to be excluded from search.
     * Defaults to: undefined
     * @type Array&lt;string&gt;
     * @memberof ProductCatalogApisearchCatalogItems
     */
    excludeUuids?: Array<string>
    /**
     * Category id.
     * Defaults to: undefined
     * @type string
     * @memberof ProductCatalogApisearchCatalogItems
     */
    categoryId?: string
    /**
     * When &#x60;true&#x60;, return only items that have no category assigned.
     * Defaults to: undefined
     * @type boolean
     * @memberof ProductCatalogApisearchCatalogItems
     */
    noCategory?: boolean
}

export interface ProductCatalogApiUpdateCatalogItemRequest {
    /**
     * Catalog item UUID
     * Defaults to: undefined
     * @type string
     * @memberof ProductCatalogApiupdateCatalogItem
     */
    itemUuid: string
    /**
     * Partial update of the catalog item: only the fields you send are changed. Omitted fields keep their current values. 
     * @type ProductCatalogItemUpdateRequest
     * @memberof ProductCatalogApiupdateCatalogItem
     */
    productCatalogItemUpdateRequest: ProductCatalogItemUpdateRequest
}

export class ObjectProductCatalogApi {
    private api: ObservableProductCatalogApi

    public constructor(configuration: Configuration, requestFactory?: ProductCatalogApiRequestFactory, responseProcessor?: ProductCatalogApiResponseProcessor) {
        this.api = new ObservableProductCatalogApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new catalog item.
     * Create Catalog Item
     * @param param the request object
     */
    public createCatalogItemWithHttpInfo(param: ProductCatalogApiCreateCatalogItemRequest, options?: ConfigurationOptions): Promise<HttpInfo<ProductCatalogItemResponse>> {
        return this.api.createCatalogItemWithHttpInfo(param.productCatalogItemRequest,  options).toPromise();
    }

    /**
     * Create a new catalog item.
     * Create Catalog Item
     * @param param the request object
     */
    public createCatalogItem(param: ProductCatalogApiCreateCatalogItemRequest, options?: ConfigurationOptions): Promise<ProductCatalogItemResponse> {
        return this.api.createCatalogItem(param.productCatalogItemRequest,  options).toPromise();
    }

    /**
     * Delete catalog item.
     * Delete Catalog Item
     * @param param the request object
     */
    public deleteCatalogItemWithHttpInfo(param: ProductCatalogApiDeleteCatalogItemRequest, options?: ConfigurationOptions): Promise<HttpInfo<any>> {
        return this.api.deleteCatalogItemWithHttpInfo(param.itemUuid,  options).toPromise();
    }

    /**
     * Delete catalog item.
     * Delete Catalog Item
     * @param param the request object
     */
    public deleteCatalogItem(param: ProductCatalogApiDeleteCatalogItemRequest, options?: ConfigurationOptions): Promise<any> {
        return this.api.deleteCatalogItem(param.itemUuid,  options).toPromise();
    }

    /**
     * Get catalog item.
     * Catalog Item Details
     * @param param the request object
     */
    public getCatalogItemWithHttpInfo(param: ProductCatalogApiGetCatalogItemRequest, options?: ConfigurationOptions): Promise<HttpInfo<ProductCatalogItemResponse>> {
        return this.api.getCatalogItemWithHttpInfo(param.itemUuid,  options).toPromise();
    }

    /**
     * Get catalog item.
     * Catalog Item Details
     * @param param the request object
     */
    public getCatalogItem(param: ProductCatalogApiGetCatalogItemRequest, options?: ConfigurationOptions): Promise<ProductCatalogItemResponse> {
        return this.api.getCatalogItem(param.itemUuid,  options).toPromise();
    }

    /**
     * This method searches for items in your [product catalog](https://support.pandadoc.com/en/articles/9714691-product-catalog).  Use the `query` parameter to search in title, SKU, description, category name, custom fields name and value. You can also search for items by their type, billing type, and category id.  Order search results, in both ascending and descending order, by these item properties:  - SKU - Name - Price - Modification date  Use the `exclude_uuids` parameter to exclude particular uuids from the search request. 
     * Search Catalog Items
     * @param param the request object
     */
    public searchCatalogItemsWithHttpInfo(param: ProductCatalogApiSearchCatalogItemsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<ProductCatalogItemSearchListResponse>> {
        return this.api.searchCatalogItemsWithHttpInfo(param.page, param.perPage, param.query, param.orderBy, param.types, param.billingTypes, param.excludeUuids, param.categoryId, param.noCategory,  options).toPromise();
    }

    /**
     * This method searches for items in your [product catalog](https://support.pandadoc.com/en/articles/9714691-product-catalog).  Use the `query` parameter to search in title, SKU, description, category name, custom fields name and value. You can also search for items by their type, billing type, and category id.  Order search results, in both ascending and descending order, by these item properties:  - SKU - Name - Price - Modification date  Use the `exclude_uuids` parameter to exclude particular uuids from the search request. 
     * Search Catalog Items
     * @param param the request object
     */
    public searchCatalogItems(param: ProductCatalogApiSearchCatalogItemsRequest = {}, options?: ConfigurationOptions): Promise<ProductCatalogItemSearchListResponse> {
        return this.api.searchCatalogItems(param.page, param.perPage, param.query, param.orderBy, param.types, param.billingTypes, param.excludeUuids, param.categoryId, param.noCategory,  options).toPromise();
    }

    /**
     * Update catalog item.
     * Update Catalog Item
     * @param param the request object
     */
    public updateCatalogItemWithHttpInfo(param: ProductCatalogApiUpdateCatalogItemRequest, options?: ConfigurationOptions): Promise<HttpInfo<ProductCatalogItemResponse>> {
        return this.api.updateCatalogItemWithHttpInfo(param.itemUuid, param.productCatalogItemUpdateRequest,  options).toPromise();
    }

    /**
     * Update catalog item.
     * Update Catalog Item
     * @param param the request object
     */
    public updateCatalogItem(param: ProductCatalogApiUpdateCatalogItemRequest, options?: ConfigurationOptions): Promise<ProductCatalogItemResponse> {
        return this.api.updateCatalogItem(param.itemUuid, param.productCatalogItemUpdateRequest,  options).toPromise();
    }

}

import { ObservableQuotesApi } from "./ObservableAPI";
import { QuotesApiRequestFactory, QuotesApiResponseProcessor} from "../apis/QuotesApi";

export interface QuotesApiBatchUpdateQuotesRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof QuotesApibatchUpdateQuotes
     */
    documentId: string
    /**
     * Batch payload. Each entry carries the quote &#x60;id&#x60; plus the same fields as the single-quote update request. 
     * @type QuotesBatchUpdateRequest
     * @memberof QuotesApibatchUpdateQuotes
     */
    quotesBatchUpdateRequest: QuotesBatchUpdateRequest
}

export interface QuotesApiUpdateQuoteRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof QuotesApiupdateQuote
     */
    documentId: string
    /**
     * Quote ID
     * Defaults to: undefined
     * @type string
     * @memberof QuotesApiupdateQuote
     */
    quoteId: string
    /**
     * Quote update payload. Sections and items are replaced by the lists in the request, so pass every section and item you want to keep, in the desired order. 
     * @type QuoteUpdateRequest
     * @memberof QuotesApiupdateQuote
     */
    quoteUpdateRequest: QuoteUpdateRequest
}

export class ObjectQuotesApi {
    private api: ObservableQuotesApi

    public constructor(configuration: Configuration, requestFactory?: QuotesApiRequestFactory, responseProcessor?: QuotesApiResponseProcessor) {
        this.api = new ObservableQuotesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This operation updates multiple quotes within a single document in one request — the batch variant of <a href=\"#/operations/updateQuote\">Quote update</a>. The response is always `200 OK` once the request itself is valid; each quote\'s outcome is reported independently in `results[]`, so one bad quote does not fail the others. If several requests update the same quote in parallel, the last write wins. See `QuotesBatchUpdateResult` for the possible per-quote outcomes.  > 📘 **Permissions** > > Requires the \'Can Edit Document\' and \'Can Edit Content\' permissions. > The document must be in Draft (`document.draft`). > Updating quotes is available on plans that include > [Product Catalog](https://support.pandadoc.com/en/articles/9714691-product-catalog).  > 🚧 **Beta** > > This endpoint is currently in beta and may change without notice.  > 🚧 Payload size > > The maximum request body size is 512 KiB (524288 bytes). Larger requests return `413` before any quote is processed. 
     * [Beta] Update Multiple Quotes
     * @param param the request object
     */
    public batchUpdateQuotesWithHttpInfo(param: QuotesApiBatchUpdateQuotesRequest, options?: ConfigurationOptions): Promise<HttpInfo<QuotesBatchUpdateResponse>> {
        return this.api.batchUpdateQuotesWithHttpInfo(param.documentId, param.quotesBatchUpdateRequest,  options).toPromise();
    }

    /**
     * This operation updates multiple quotes within a single document in one request — the batch variant of <a href=\"#/operations/updateQuote\">Quote update</a>. The response is always `200 OK` once the request itself is valid; each quote\'s outcome is reported independently in `results[]`, so one bad quote does not fail the others. If several requests update the same quote in parallel, the last write wins. See `QuotesBatchUpdateResult` for the possible per-quote outcomes.  > 📘 **Permissions** > > Requires the \'Can Edit Document\' and \'Can Edit Content\' permissions. > The document must be in Draft (`document.draft`). > Updating quotes is available on plans that include > [Product Catalog](https://support.pandadoc.com/en/articles/9714691-product-catalog).  > 🚧 **Beta** > > This endpoint is currently in beta and may change without notice.  > 🚧 Payload size > > The maximum request body size is 512 KiB (524288 bytes). Larger requests return `413` before any quote is processed. 
     * [Beta] Update Multiple Quotes
     * @param param the request object
     */
    public batchUpdateQuotes(param: QuotesApiBatchUpdateQuotesRequest, options?: ConfigurationOptions): Promise<QuotesBatchUpdateResponse> {
        return this.api.batchUpdateQuotes(param.documentId, param.quotesBatchUpdateRequest,  options).toPromise();
    }

    /**
     * This operation updates the details of a specific quote within a document by specifying the document ID and quote ID.  > 📘 **Permissions** > > Requires the \'Can Edit Document\' and \'Can Edit Content\' permissions. > The document must be in Draft (`document.draft`). > Updating quotes is available on plans that include > [Product Catalog](https://support.pandadoc.com/en/articles/9714691-product-catalog).  > 🚧 Payload size > > The maximum request body size is 512 KiB (524288 bytes). Larger requests return `413` and are not applied. 
     * Quote update
     * @param param the request object
     */
    public updateQuoteWithHttpInfo(param: QuotesApiUpdateQuoteRequest, options?: ConfigurationOptions): Promise<HttpInfo<QuoteResponse>> {
        return this.api.updateQuoteWithHttpInfo(param.documentId, param.quoteId, param.quoteUpdateRequest,  options).toPromise();
    }

    /**
     * This operation updates the details of a specific quote within a document by specifying the document ID and quote ID.  > 📘 **Permissions** > > Requires the \'Can Edit Document\' and \'Can Edit Content\' permissions. > The document must be in Draft (`document.draft`). > Updating quotes is available on plans that include > [Product Catalog](https://support.pandadoc.com/en/articles/9714691-product-catalog).  > 🚧 Payload size > > The maximum request body size is 512 KiB (524288 bytes). Larger requests return `413` and are not applied. 
     * Quote update
     * @param param the request object
     */
    public updateQuote(param: QuotesApiUpdateQuoteRequest, options?: ConfigurationOptions): Promise<QuoteResponse> {
        return this.api.updateQuote(param.documentId, param.quoteId, param.quoteUpdateRequest,  options).toPromise();
    }

}

import { ObservableRetrieveDocumentsDetailsApi } from "./ObservableAPI";
import { RetrieveDocumentsDetailsApiRequestFactory, RetrieveDocumentsDetailsApiResponseProcessor} from "../apis/RetrieveDocumentsDetailsApi";

export interface RetrieveDocumentsDetailsApiDetailsDocumentRequest {
    /**
     * Specify document ID.
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApidetailsDocument
     */
    documentId: string
}

export interface RetrieveDocumentsDetailsApiGetDocumentEsignDisclosureRequest {
    /**
     * The unique identifier of the document. 
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApigetDocumentEsignDisclosure
     */
    documentId: string
}

export interface RetrieveDocumentsDetailsApiListDocumentsRequest {
    /**
     * Filters by parent template. This Parameter can\&#39;t be used with form_id.
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    templateId?: string
    /**
     * Filters by parent form. This parameter can\&#39;t be used with template_id.
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    formId?: string
    /**
     * Filters by the folder where the documents are stored.
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    folderUuid?: string
    /**
     * Filters by recipient or approver with this \&#39;contact_id\&#39;.
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    contactId?: string
    /**
     * Limits the size of the response. Default is 50 documents, maximum is 100 documents.
     * Defaults to: undefined
     * @type number
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    count?: number
    /**
     * Paginates the search result. Increase value to get the next page of results.
     * Minimum: 1
     * Defaults to: undefined
     * @type number
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    page?: number
    /**
     * Defines the sorting of the result. Use &#x60;date_created&#x60; for ASC and &#x60;-date_created&#x60; for DESC sorting. 
     * Defaults to: undefined
     * @type DocumentOrderingFieldsEnum
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    orderBy?: DocumentOrderingFieldsEnum
    /**
     * Limits results to the documents with the &#x60;date_created&#x60; greater than or equal to this value.
     * Defaults to: undefined
     * @type Date
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    createdFrom?: Date
    /**
     * Limits results to the documents with the &#x60;date_created&#x60; less than this value.
     * Defaults to: undefined
     * @type Date
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    createdTo?: Date
    /**
     * Returns only the deleted documents.
     * Defaults to: undefined
     * @type boolean
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    deleted?: boolean
    /**
     * Searches for a document by its &#x60;id&#x60;.
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    id?: string
    /**
     * Limits results to the documents with the &#x60;date_completed&#x60; greater than or equal to this value.
     * Defaults to: undefined
     * @type Date
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    completedFrom?: Date
    /**
     * Limits results to the documents with the &#x60;date_completed&#x60; less than this value.
     * Defaults to: undefined
     * @type Date
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    completedTo?: Date
    /**
     * Filter documents by the owner\&#39;s \&#39;membership_id\&#39;.
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    membershipId?: string
    /**
     * Filters documents by metadata. Pass metadata in the format of &#x60;metadata_{metadata-key}&#x3D;{metadata-value}&#x60; such as &#x60;metadata_opportunity_id&#x3D;2181432&#x60;. The &#x60;metadata_&#x60; prefix is always required.
     * Defaults to: undefined
     * @type Array&lt;string&gt;
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    metadata?: Array<string>
    /**
     * Limits results to the documents with the &#x60;date_modified&#x60; greater than or equal to this value.
     * Defaults to: undefined
     * @type Date
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    modifiedFrom?: Date
    /**
     * Limits results to the documents with the &#x60;date_modified&#x60; less than this value.
     * Defaults to: undefined
     * @type Date
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    modifiedTo?: Date
    /**
     * Search query, case-insensitive. Filters the results by name; for documents, also by reference number (stored on the template level). 
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    q?: string
    /**
     * Filters documents by the status.   * 0: document.draft   * 1: document.sent   * 2: document.completed   * 3: document.uploaded   * 4: document.error   * 5: document.viewed   * 6: document.waiting_approval   * 7: document.approved   * 8: document.rejected   * 9: document.waiting_pay   * 10: document.paid   * 11: document.voided   * 12: document.declined   * 13: document.external_review   * 14: document.scheduled 
     * Defaults to: undefined
     * @type DocumentStatusRequestEnum
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    status?: DocumentStatusRequestEnum
    /**
     * Exludes documents with this status.   * 0: document.draft   * 1: document.sent   * 2: document.completed   * 3: document.uploaded   * 4: document.error   * 5: document.viewed   * 6: document.waiting_approval   * 7: document.approved   * 8: document.rejected   * 9: document.waiting_pay   * 10: document.paid   * 11: document.voided   * 12: document.declined   * 13: document.external_review   * 14: document.scheduled 
     * Defaults to: undefined
     * @type DocumentStatusRequestEnum
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    statusNe?: DocumentStatusRequestEnum
    /**
     * Filters documents by tag.
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApilistDocuments
     */
    tag?: string
}

export interface RetrieveDocumentsDetailsApiStatusDocumentRequest {
    /**
     * Specify document ID.
     * Defaults to: undefined
     * @type string
     * @memberof RetrieveDocumentsDetailsApistatusDocument
     */
    documentId: string
}

export class ObjectRetrieveDocumentsDetailsApi {
    private api: ObservableRetrieveDocumentsDetailsApi

    public constructor(configuration: Configuration, requestFactory?: RetrieveDocumentsDetailsApiRequestFactory, responseProcessor?: RetrieveDocumentsDetailsApiResponseProcessor) {
        this.api = new ObservableRetrieveDocumentsDetailsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Return detailed data about a document. Use Document Status for getting just a basic info and status.  Get details about a document by its `id`. Details include:  - Basic document information (name, document state, owner, sender, grand total, etc.) - Recipients (completion status, signing order, etc.) - Fields with values (incl. Collect Files field) - Tokens (variables) with values - Pricing information (pricing tables, products, quotes, etc.) - Content block names for table, image, and text blocks (tables, images, texts) - Metadata - Tags - Linked objects - [Approval flow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) (if present) - Active editing lock (holder and expiry), when the document is locked - Timestamps associated with a document. Note that `date_modified` means any changes associated with the recipients and document status, while `content_date_modified` reflects any changes in the document content. 
     * Get Document Details
     * @param param the request object
     */
    public detailsDocumentWithHttpInfo(param: RetrieveDocumentsDetailsApiDetailsDocumentRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentDetailsResponse>> {
        return this.api.detailsDocumentWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * Return detailed data about a document. Use Document Status for getting just a basic info and status.  Get details about a document by its `id`. Details include:  - Basic document information (name, document state, owner, sender, grand total, etc.) - Recipients (completion status, signing order, etc.) - Fields with values (incl. Collect Files field) - Tokens (variables) with values - Pricing information (pricing tables, products, quotes, etc.) - Content block names for table, image, and text blocks (tables, images, texts) - Metadata - Tags - Linked objects - [Approval flow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) (if present) - Active editing lock (holder and expiry), when the document is locked - Timestamps associated with a document. Note that `date_modified` means any changes associated with the recipients and document status, while `content_date_modified` reflects any changes in the document content. 
     * Get Document Details
     * @param param the request object
     */
    public detailsDocument(param: RetrieveDocumentsDetailsApiDetailsDocumentRequest, options?: ConfigurationOptions): Promise<DocumentDetailsResponse> {
        return this.api.detailsDocument(param.documentId,  options).toPromise();
    }

    /**
     * Retrieves the current version of eSign disclosure text for a specified document. 
     * Document eSign disclosure
     * @param param the request object
     */
    public getDocumentEsignDisclosureWithHttpInfo(param: RetrieveDocumentsDetailsApiGetDocumentEsignDisclosureRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentESignDisclosure>> {
        return this.api.getDocumentEsignDisclosureWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * Retrieves the current version of eSign disclosure text for a specified document. 
     * Document eSign disclosure
     * @param param the request object
     */
    public getDocumentEsignDisclosure(param: RetrieveDocumentsDetailsApiGetDocumentEsignDisclosureRequest, options?: ConfigurationOptions): Promise<DocumentESignDisclosure> {
        return this.api.getDocumentEsignDisclosure(param.documentId,  options).toPromise();
    }

    /**
     * This endpoint will let you list and search for the documents. ### [Here](https://developers.pandadoc.com/docs/list-search-documents-api) you can find how to filter, search and order documents. 
     * List Documents
     * @param param the request object
     */
    public listDocumentsWithHttpInfo(param: RetrieveDocumentsDetailsApiListDocumentsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<DocumentListResponse>> {
        return this.api.listDocumentsWithHttpInfo(param.templateId, param.formId, param.folderUuid, param.contactId, param.count, param.page, param.orderBy, param.createdFrom, param.createdTo, param.deleted, param.id, param.completedFrom, param.completedTo, param.membershipId, param.metadata, param.modifiedFrom, param.modifiedTo, param.q, param.status, param.statusNe, param.tag,  options).toPromise();
    }

    /**
     * This endpoint will let you list and search for the documents. ### [Here](https://developers.pandadoc.com/docs/list-search-documents-api) you can find how to filter, search and order documents. 
     * List Documents
     * @param param the request object
     */
    public listDocuments(param: RetrieveDocumentsDetailsApiListDocumentsRequest = {}, options?: ConfigurationOptions): Promise<DocumentListResponse> {
        return this.api.listDocuments(param.templateId, param.formId, param.folderUuid, param.contactId, param.count, param.page, param.orderBy, param.createdFrom, param.createdTo, param.deleted, param.id, param.completedFrom, param.completedTo, param.membershipId, param.metadata, param.modifiedFrom, param.modifiedTo, param.q, param.status, param.statusNe, param.tag,  options).toPromise();
    }

    /**
     * It is useful to request document status to ensure a document is in the expected state before calling additional API methods.   ### Required Document Statuses  Here are some common methods and the `document.status` required to proceed:  | API Method           | Required Document State | | :------------------- | :---------------------- | | Send A Document      | `document.draft`        | | Get Document Details | `document.draft`        | | Embed A Document     | `document.sent`         | | Download A Document  | `document.completed`    |  > 📘 Polling vs Webhooks >  > If you are using the `GET` document status endpoint for [**polling**](https://en.wikipedia.org/wiki/Polling_(computer_science)), we also support and recommend using **webhooks** for event-driven needs: <https://developers.pandadoc.com/docs/listen-document-status-changes#/>  ### Available Document Statuses  The following is a complete list of all possible document statuses returned:  | Document Status             | Status Description                                                                                                                                                                                                               | | :-------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | `document.uploaded`         | The document has just been created or uploaded. It is in processing and will be in `document.draft` state soon.                                                                                                           | | `document.error`            | The document creation has failed. This status is terminal, you should stop polling after getting it. | `document.draft`            | The document is in a draft state. All aspects of the document can be edited in this state. Our API does not support edits after the document has been created, but it can still be edited manually on <https://app.pandadoc.com> | | `document.sent`             | The document has been \"sealed\" and optionally sent. No further document edits can occur except for document recipient(s) filling out or signing the document.                                                                    | | `document.viewed`           | Document recipient(s) have viewed the sent document.                                                                                                                                                                             | | `document.waiting_approval` | The document has an [automatic approval workflow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) and has not yet been approved.                                                      | | `document.rejected`         | The document has an [automatic approval workflow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) and was rejected.                                                                   | | `document.approved`         | The document has an [automatic approval workflow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) and was approved.                                                                   | | `document.waiting_pay`      | The document has a [Stripe payment](https://support.pandadoc.com/en/articles/9714942-stripe-checkout-payments) option and is awaiting payment.                                                                              | | `document.paid`             | The document has a [Stripe payment](https://support.pandadoc.com/en/articles/9714942-stripe-checkout-payments) option and was paid.                                                                                         | | `document.completed`        | The document has been completed by all recipients.                                                                                                                                                                               | | `document.voided`           | The document expired and is no longer available for completion or signature.                                                                                                                                                     | | `document.declined`         | The document was [manually marked](https://support.pandadoc.com/en/articles/9714842-manually-change-document-status) as \"Declined\"                                                                                    | | `document.external_review`  | The document is reviewed by it\'s recipient using Suggest Edit feature                                                                                                                                                            | | `document.scheduled`        | The document is a draft scheduled to be sent automatically at a future time.                                                                                                                                                     | 
     * Get Document Status
     * @param param the request object
     */
    public statusDocumentWithHttpInfo(param: RetrieveDocumentsDetailsApiStatusDocumentRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentStatusResponse>> {
        return this.api.statusDocumentWithHttpInfo(param.documentId,  options).toPromise();
    }

    /**
     * It is useful to request document status to ensure a document is in the expected state before calling additional API methods.   ### Required Document Statuses  Here are some common methods and the `document.status` required to proceed:  | API Method           | Required Document State | | :------------------- | :---------------------- | | Send A Document      | `document.draft`        | | Get Document Details | `document.draft`        | | Embed A Document     | `document.sent`         | | Download A Document  | `document.completed`    |  > 📘 Polling vs Webhooks >  > If you are using the `GET` document status endpoint for [**polling**](https://en.wikipedia.org/wiki/Polling_(computer_science)), we also support and recommend using **webhooks** for event-driven needs: <https://developers.pandadoc.com/docs/listen-document-status-changes#/>  ### Available Document Statuses  The following is a complete list of all possible document statuses returned:  | Document Status             | Status Description                                                                                                                                                                                                               | | :-------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | `document.uploaded`         | The document has just been created or uploaded. It is in processing and will be in `document.draft` state soon.                                                                                                           | | `document.error`            | The document creation has failed. This status is terminal, you should stop polling after getting it. | `document.draft`            | The document is in a draft state. All aspects of the document can be edited in this state. Our API does not support edits after the document has been created, but it can still be edited manually on <https://app.pandadoc.com> | | `document.sent`             | The document has been \"sealed\" and optionally sent. No further document edits can occur except for document recipient(s) filling out or signing the document.                                                                    | | `document.viewed`           | Document recipient(s) have viewed the sent document.                                                                                                                                                                             | | `document.waiting_approval` | The document has an [automatic approval workflow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) and has not yet been approved.                                                      | | `document.rejected`         | The document has an [automatic approval workflow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) and was rejected.                                                                   | | `document.approved`         | The document has an [automatic approval workflow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) and was approved.                                                                   | | `document.waiting_pay`      | The document has a [Stripe payment](https://support.pandadoc.com/en/articles/9714942-stripe-checkout-payments) option and is awaiting payment.                                                                              | | `document.paid`             | The document has a [Stripe payment](https://support.pandadoc.com/en/articles/9714942-stripe-checkout-payments) option and was paid.                                                                                         | | `document.completed`        | The document has been completed by all recipients.                                                                                                                                                                               | | `document.voided`           | The document expired and is no longer available for completion or signature.                                                                                                                                                     | | `document.declined`         | The document was [manually marked](https://support.pandadoc.com/en/articles/9714842-manually-change-document-status) as \"Declined\"                                                                                    | | `document.external_review`  | The document is reviewed by it\'s recipient using Suggest Edit feature                                                                                                                                                            | | `document.scheduled`        | The document is a draft scheduled to be sent automatically at a future time.                                                                                                                                                     | 
     * Get Document Status
     * @param param the request object
     */
    public statusDocument(param: RetrieveDocumentsDetailsApiStatusDocumentRequest, options?: ConfigurationOptions): Promise<DocumentStatusResponse> {
        return this.api.statusDocument(param.documentId,  options).toPromise();
    }

}

import { ObservableSendSignDocumentsApi } from "./ObservableAPI";
import { SendSignDocumentsApiRequestFactory, SendSignDocumentsApiResponseProcessor} from "../apis/SendSignDocumentsApi";

export interface SendSignDocumentsApiCreateDocumentSigningSessionRequest {
    /**
     * Specify document ID.
     * Defaults to: undefined
     * @type string
     * @memberof SendSignDocumentsApicreateDocumentSigningSession
     */
    documentId: string
    /**
     * Who the signing session is for. Send either the recipient\&#39;s &#x60;recipient&#x60; email or &#x60;recipient_id&#x60; (pass exactly one) and, optionally, how long the session link stays valid (&#x60;lifetime&#x60;, in seconds; defaults to 3600). 
     * @type DocumentCreateLinkRequest
     * @memberof SendSignDocumentsApicreateDocumentSigningSession
     */
    documentCreateLinkRequest: DocumentCreateLinkRequest
}

export interface SendSignDocumentsApiSendDocumentRequest {
    /**
     * Specify document ID. 
     * Defaults to: undefined
     * @type string
     * @memberof SendSignDocumentsApisendDocument
     */
    documentId: string
    /**
     * Options applied when sending the document, such as the email subject and message, the sender, whether recipients are notified (&#x60;silent&#x60;), and — for documents with an approval workflow — the selected approvers. 
     * @type DocumentSendRequest
     * @memberof SendSignDocumentsApisendDocument
     */
    documentSendRequest: DocumentSendRequest
}

export class ObjectSendSignDocumentsApi {
    private api: ObservableSendSignDocumentsApi

    public constructor(configuration: Configuration, requestFactory?: SendSignDocumentsApiRequestFactory, responseProcessor?: SendSignDocumentsApiResponseProcessor) {
        this.api = new ObservableSendSignDocumentsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Creates a document session for a recipient to view and sign a document.  Identify the recipient by exactly one of `recipient` (email) or `recipient_id`. Use `recipient_id` for recipients created without an email address. Passing both, or neither, returns a 400 error.  This endpoint has no `silent` parameter. To avoid sending notifications to the recipient, pass `silent: true` to [Send Document](https://developers.pandadoc.com/reference/send-document).  > 📘 How to create an Embedded Sign session > For more information on how to create an Embedded Sign session, see the [Embedded Signing](https://developers.pandadoc.com/docs/embedded-signing) documentation. 
     * Create Document Signing Session
     * @param param the request object
     */
    public createDocumentSigningSessionWithHttpInfo(param: SendSignDocumentsApiCreateDocumentSigningSessionRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentCreateLinkResponse>> {
        return this.api.createDocumentSigningSessionWithHttpInfo(param.documentId, param.documentCreateLinkRequest,  options).toPromise();
    }

    /**
     * Creates a document session for a recipient to view and sign a document.  Identify the recipient by exactly one of `recipient` (email) or `recipient_id`. Use `recipient_id` for recipients created without an email address. Passing both, or neither, returns a 400 error.  This endpoint has no `silent` parameter. To avoid sending notifications to the recipient, pass `silent: true` to [Send Document](https://developers.pandadoc.com/reference/send-document).  > 📘 How to create an Embedded Sign session > For more information on how to create an Embedded Sign session, see the [Embedded Signing](https://developers.pandadoc.com/docs/embedded-signing) documentation. 
     * Create Document Signing Session
     * @param param the request object
     */
    public createDocumentSigningSession(param: SendSignDocumentsApiCreateDocumentSigningSessionRequest, options?: ConfigurationOptions): Promise<DocumentCreateLinkResponse> {
        return this.api.createDocumentSigningSession(param.documentId, param.documentCreateLinkRequest,  options).toPromise();
    }

    /**
     * > 🚧 Using the Sandbox Key >  > When you use a [sandbox API key](https://developers.pandadoc.com/reference/sandbox-key) during the free trial period, the sender and recipient email addresses must be from the same organisation (email domain).  ## Document State  - You can only send a document in the `document.draft` status. - After creating a new document, it usually retains a `document.uploaded` status for 3-5 seconds while the document syncs across PandaDoc servers. When the document is available for further API calls, it moves to the `document.draft` state. Use [Document Status](/reference/document-status) or [Webhooks](/reference/on-document-status-change) to check document status. - Moving a document to the `document.sent` status finalizes the document structure, before recipients can complete it. - If a template used for the document creation has an approval workflow turned on, the sent document moves to the `document.waiting_approval` status. Once the document is approved, you need to make the call again to move the document to `document.sent` status.  ## Send and Silence Notifications  - By default, PandaDoc sends a notification email to the recipient, as well as notifications the sender has configured. You may disable all notifications for recipients by passing `silent: true`. This is useful when you are using alternative delivery methods such as linking to the document or embedding the document. - The `silent: true` parameter disables sent, viewed, comment and completed document email notifications. \"Document Approval\" notification won\'t be affected by this parameter. - If you pass `silent: false`, the document is going to be delivered by email and/or SMS.   ![Example email. Branding can be changed in workspace settings](https://files.readme.io/cc5a03e-email2.png)  ## Select Approver from Group  If you have previously set up an approval workflow with selectable groups on the UI, you can select a particular approver from this group. Learn more about [selectable groups](https://support.pandadoc.com/en/articles/9714799-approval-workflow#h_01H4GNY5GSGG38BPYY46XV7GB4).   To set an approver, we recommend to follow these steps:  1. Run the [Document Details](https://developers.pandadoc.com/reference/details-document) request. 2. Copy the `steps` part from the `approval_execution` section of the response into the `selected_approvers` field of the Send Document payload. 3. Modify your payload according to business needs: set `is_selected` to true for one approver.  > 📘 **Note**: You can change the selected approver only if you revert your document back to the `document.draft` status. 
     * Send Document
     * @param param the request object
     */
    public sendDocumentWithHttpInfo(param: SendSignDocumentsApiSendDocumentRequest, options?: ConfigurationOptions): Promise<HttpInfo<DocumentSendResponse>> {
        return this.api.sendDocumentWithHttpInfo(param.documentId, param.documentSendRequest,  options).toPromise();
    }

    /**
     * > 🚧 Using the Sandbox Key >  > When you use a [sandbox API key](https://developers.pandadoc.com/reference/sandbox-key) during the free trial period, the sender and recipient email addresses must be from the same organisation (email domain).  ## Document State  - You can only send a document in the `document.draft` status. - After creating a new document, it usually retains a `document.uploaded` status for 3-5 seconds while the document syncs across PandaDoc servers. When the document is available for further API calls, it moves to the `document.draft` state. Use [Document Status](/reference/document-status) or [Webhooks](/reference/on-document-status-change) to check document status. - Moving a document to the `document.sent` status finalizes the document structure, before recipients can complete it. - If a template used for the document creation has an approval workflow turned on, the sent document moves to the `document.waiting_approval` status. Once the document is approved, you need to make the call again to move the document to `document.sent` status.  ## Send and Silence Notifications  - By default, PandaDoc sends a notification email to the recipient, as well as notifications the sender has configured. You may disable all notifications for recipients by passing `silent: true`. This is useful when you are using alternative delivery methods such as linking to the document or embedding the document. - The `silent: true` parameter disables sent, viewed, comment and completed document email notifications. \"Document Approval\" notification won\'t be affected by this parameter. - If you pass `silent: false`, the document is going to be delivered by email and/or SMS.   ![Example email. Branding can be changed in workspace settings](https://files.readme.io/cc5a03e-email2.png)  ## Select Approver from Group  If you have previously set up an approval workflow with selectable groups on the UI, you can select a particular approver from this group. Learn more about [selectable groups](https://support.pandadoc.com/en/articles/9714799-approval-workflow#h_01H4GNY5GSGG38BPYY46XV7GB4).   To set an approver, we recommend to follow these steps:  1. Run the [Document Details](https://developers.pandadoc.com/reference/details-document) request. 2. Copy the `steps` part from the `approval_execution` section of the response into the `selected_approvers` field of the Send Document payload. 3. Modify your payload according to business needs: set `is_selected` to true for one approver.  > 📘 **Note**: You can change the selected approver only if you revert your document back to the `document.draft` status. 
     * Send Document
     * @param param the request object
     */
    public sendDocument(param: SendSignDocumentsApiSendDocumentRequest, options?: ConfigurationOptions): Promise<DocumentSendResponse> {
        return this.api.sendDocument(param.documentId, param.documentSendRequest,  options).toPromise();
    }

}

import { ObservableTemplateApprovalWorkflowsApi } from "./ObservableAPI";
import { TemplateApprovalWorkflowsApiRequestFactory, TemplateApprovalWorkflowsApiResponseProcessor} from "../apis/TemplateApprovalWorkflowsApi";

export interface TemplateApprovalWorkflowsApiGetTemplateApprovalWorkflowRequest {
    /**
     * Unique identifier of the template.
     * Defaults to: undefined
     * @type string
     * @memberof TemplateApprovalWorkflowsApigetTemplateApprovalWorkflow
     */
    templateId: string
}

export interface TemplateApprovalWorkflowsApiUpdateTemplateApprovalWorkflowRequest {
    /**
     * Unique identifier of the template.
     * Defaults to: undefined
     * @type string
     * @memberof TemplateApprovalWorkflowsApiupdateTemplateApprovalWorkflow
     */
    templateId: string
    /**
     * Full replacement of the Submit for approval configuration.
     * @type ApprovalWorkflowRequest
     * @memberof TemplateApprovalWorkflowsApiupdateTemplateApprovalWorkflow
     */
    approvalWorkflowRequest: ApprovalWorkflowRequest
}

export class ObjectTemplateApprovalWorkflowsApi {
    private api: ObservableTemplateApprovalWorkflowsApi

    public constructor(configuration: Configuration, requestFactory?: TemplateApprovalWorkflowsApiRequestFactory, responseProcessor?: TemplateApprovalWorkflowsApiResponseProcessor) {
        this.api = new ObservableTemplateApprovalWorkflowsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the Submit for approval configuration on a template. Learn more about [approval workflows](https://support.pandadoc.com/en/?q=Approval+workflow). 
     * [Beta] Get Template Approval Workflow
     * @param param the request object
     */
    public getTemplateApprovalWorkflowWithHttpInfo(param: TemplateApprovalWorkflowsApiGetTemplateApprovalWorkflowRequest, options?: ConfigurationOptions): Promise<HttpInfo<ApprovalWorkflowResponse>> {
        return this.api.getTemplateApprovalWorkflowWithHttpInfo(param.templateId,  options).toPromise();
    }

    /**
     * Retrieves the Submit for approval configuration on a template. Learn more about [approval workflows](https://support.pandadoc.com/en/?q=Approval+workflow). 
     * [Beta] Get Template Approval Workflow
     * @param param the request object
     */
    public getTemplateApprovalWorkflow(param: TemplateApprovalWorkflowsApiGetTemplateApprovalWorkflowRequest, options?: ConfigurationOptions): Promise<ApprovalWorkflowResponse> {
        return this.api.getTemplateApprovalWorkflow(param.templateId,  options).toPromise();
    }

    /**
     * Creates or replaces the Submit for approval configuration on a template. A template has at most one configuration; this operation always writes the full desired end-state. `steps` lists the stages in the approval order and must contain at least one stage. The property name stays `steps` so it matches `selected_approvers.steps` on Send Document. Learn more about [approval workflows](https://support.pandadoc.com/en/?q=Approval+workflow). 
     * [Beta] Update Template Approval Workflow
     * @param param the request object
     */
    public updateTemplateApprovalWorkflowWithHttpInfo(param: TemplateApprovalWorkflowsApiUpdateTemplateApprovalWorkflowRequest, options?: ConfigurationOptions): Promise<HttpInfo<ApprovalWorkflowResponse>> {
        return this.api.updateTemplateApprovalWorkflowWithHttpInfo(param.templateId, param.approvalWorkflowRequest,  options).toPromise();
    }

    /**
     * Creates or replaces the Submit for approval configuration on a template. A template has at most one configuration; this operation always writes the full desired end-state. `steps` lists the stages in the approval order and must contain at least one stage. The property name stays `steps` so it matches `selected_approvers.steps` on Send Document. Learn more about [approval workflows](https://support.pandadoc.com/en/?q=Approval+workflow). 
     * [Beta] Update Template Approval Workflow
     * @param param the request object
     */
    public updateTemplateApprovalWorkflow(param: TemplateApprovalWorkflowsApiUpdateTemplateApprovalWorkflowRequest, options?: ConfigurationOptions): Promise<ApprovalWorkflowResponse> {
        return this.api.updateTemplateApprovalWorkflow(param.templateId, param.approvalWorkflowRequest,  options).toPromise();
    }

}

import { ObservableTemplateFoldersApi } from "./ObservableAPI";
import { TemplateFoldersApiRequestFactory, TemplateFoldersApiResponseProcessor} from "../apis/TemplateFoldersApi";

export interface TemplateFoldersApiCreateTemplateFolderRequest {
    /**
     * The folder to create.
     * @type TemplatesFolderCreateRequest
     * @memberof TemplateFoldersApicreateTemplateFolder
     */
    templatesFolderCreateRequest: TemplatesFolderCreateRequest
}

export interface TemplateFoldersApiListTemplateFoldersRequest {
    /**
     * The UUID of the folder containing folders. To list the folders located in the root folder, remove this parameter in the request.
     * Defaults to: undefined
     * @type string
     * @memberof TemplateFoldersApilistTemplateFolders
     */
    parentUuid?: string
    /**
     * Specify how many items to return per page. Default is 50, maximum is 100. 
     * Minimum: 1
     * Maximum: 100
     * Defaults to: 50
     * @type number
     * @memberof TemplateFoldersApilistTemplateFolders
     */
    count?: number
    /**
     * Specify which page of the dataset to return. 
     * Minimum: 1
     * Defaults to: undefined
     * @type number
     * @memberof TemplateFoldersApilistTemplateFolders
     */
    page?: number
}

export interface TemplateFoldersApiUpdateTemplateFolderRequest {
    /**
     * The UUID of the folder that you are renaming. 
     * Defaults to: undefined
     * @type string
     * @memberof TemplateFoldersApiupdateTemplateFolder
     */
    folderId: string
    /**
     * The new folder name.
     * @type TemplatesFolderUpdateRequest
     * @memberof TemplateFoldersApiupdateTemplateFolder
     */
    templatesFolderUpdateRequest: TemplatesFolderUpdateRequest
}

export class ObjectTemplateFoldersApi {
    private api: ObservableTemplateFoldersApi

    public constructor(configuration: Configuration, requestFactory?: TemplateFoldersApiRequestFactory, responseProcessor?: TemplateFoldersApiResponseProcessor) {
        this.api = new ObservableTemplateFoldersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create a new folder to store your templates.  For the full list of folder operations and their limitations, see [Organize Templates and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * Create Template Folder
     * @param param the request object
     */
    public createTemplateFolderWithHttpInfo(param: TemplateFoldersApiCreateTemplateFolderRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplatesFolderCreateResponse>> {
        return this.api.createTemplateFolderWithHttpInfo(param.templatesFolderCreateRequest,  options).toPromise();
    }

    /**
     * Create a new folder to store your templates.  For the full list of folder operations and their limitations, see [Organize Templates and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * Create Template Folder
     * @param param the request object
     */
    public createTemplateFolder(param: TemplateFoldersApiCreateTemplateFolderRequest, options?: ConfigurationOptions): Promise<TemplatesFolderCreateResponse> {
        return this.api.createTemplateFolder(param.templatesFolderCreateRequest,  options).toPromise();
    }

    /**
     * Get the list of folders that contain Templates in your account.  > 📘  >  > The root folder is not listed in the response.  For the full list of folder operations and their limitations, see [Organize Templates and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * List Template Folders
     * @param param the request object
     */
    public listTemplateFoldersWithHttpInfo(param: TemplateFoldersApiListTemplateFoldersRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<TemplatesFolderListResponse>> {
        return this.api.listTemplateFoldersWithHttpInfo(param.parentUuid, param.count, param.page,  options).toPromise();
    }

    /**
     * Get the list of folders that contain Templates in your account.  > 📘  >  > The root folder is not listed in the response.  For the full list of folder operations and their limitations, see [Organize Templates and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * List Template Folders
     * @param param the request object
     */
    public listTemplateFolders(param: TemplateFoldersApiListTemplateFoldersRequest = {}, options?: ConfigurationOptions): Promise<TemplatesFolderListResponse> {
        return this.api.listTemplateFolders(param.parentUuid, param.count, param.page,  options).toPromise();
    }

    /**
     * Rename a templates folder.  For the full list of folder operations and their limitations, see [Organize Templates and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * Update Template Folder
     * @param param the request object
     */
    public updateTemplateFolderWithHttpInfo(param: TemplateFoldersApiUpdateTemplateFolderRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplatesFolderUpdateResponse>> {
        return this.api.updateTemplateFolderWithHttpInfo(param.folderId, param.templatesFolderUpdateRequest,  options).toPromise();
    }

    /**
     * Rename a templates folder.  For the full list of folder operations and their limitations, see [Organize Templates and Folders](https://developers.pandadoc.com/docs/organize-folders). 
     * Update Template Folder
     * @param param the request object
     */
    public updateTemplateFolder(param: TemplateFoldersApiUpdateTemplateFolderRequest, options?: ConfigurationOptions): Promise<TemplatesFolderUpdateResponse> {
        return this.api.updateTemplateFolder(param.folderId, param.templatesFolderUpdateRequest,  options).toPromise();
    }

}

import { ObservableTemplateSettingsApi } from "./ObservableAPI";
import { TemplateSettingsApiRequestFactory, TemplateSettingsApiResponseProcessor} from "../apis/TemplateSettingsApi";

export interface TemplateSettingsApiGetTemplateSettingsRequest {
    /**
     * Unique identifier of the template to retrieve settings for.
     * Defaults to: undefined
     * @type string
     * @memberof TemplateSettingsApigetTemplateSettings
     */
    templateId: string
}

export interface TemplateSettingsApiGetTemplateSharesRequest {
    /**
     * Unique identifier of the Template to retrieve Shares for.
     * Defaults to: undefined
     * @type string
     * @memberof TemplateSettingsApigetTemplateShares
     */
    templateId: string
}

export interface TemplateSettingsApiUpdateTemplateSettingsRequest {
    /**
     * Unique identifier of the template to update settings for.
     * Defaults to: undefined
     * @type string
     * @memberof TemplateSettingsApiupdateTemplateSettings
     */
    templateId: string
    /**
     * Template settings update request. Currently only &#x60;language&#x60; can be changed.
     * @type TemplateSettingsUpdateRequest
     * @memberof TemplateSettingsApiupdateTemplateSettings
     */
    templateSettingsUpdateRequest: TemplateSettingsUpdateRequest
}

export interface TemplateSettingsApiUpdateTemplateSharingSettingsRequest {
    /**
     * Unique identifier of the Template whose Shares are being replaced.
     * Defaults to: undefined
     * @type string
     * @memberof TemplateSettingsApiupdateTemplateSharingSettings
     */
    templateId: string
    /**
     * Sharing settings update request. Provide the complete set of Workspace IDs the Template should be shared with; an empty list removes all shares.
     * @type TemplateSharesRequest
     * @memberof TemplateSettingsApiupdateTemplateSharingSettings
     */
    templateSharesRequest: TemplateSharesRequest
}

export class ObjectTemplateSettingsApi {
    private api: ObservableTemplateSettingsApi

    public constructor(configuration: Configuration, requestFactory?: TemplateSettingsApiRequestFactory, responseProcessor?: TemplateSettingsApiResponseProcessor) {
        this.api = new ObservableTemplateSettingsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Retrieves the settings for a specified template. Only the language field is currently supported. 
     * Get Template Settings
     * @param param the request object
     */
    public getTemplateSettingsWithHttpInfo(param: TemplateSettingsApiGetTemplateSettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateSettingsResponse>> {
        return this.api.getTemplateSettingsWithHttpInfo(param.templateId,  options).toPromise();
    }

    /**
     * Retrieves the settings for a specified template. Only the language field is currently supported. 
     * Get Template Settings
     * @param param the request object
     */
    public getTemplateSettings(param: TemplateSettingsApiGetTemplateSettingsRequest, options?: ConfigurationOptions): Promise<TemplateSettingsResponse> {
        return this.api.getTemplateSettings(param.templateId,  options).toPromise();
    }

    /**
     * Retrieves template sharing settings. 
     * Get Template Sharing Settings
     * @param param the request object
     */
    public getTemplateSharesWithHttpInfo(param: TemplateSettingsApiGetTemplateSharesRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateSharesResponse>> {
        return this.api.getTemplateSharesWithHttpInfo(param.templateId,  options).toPromise();
    }

    /**
     * Retrieves template sharing settings. 
     * Get Template Sharing Settings
     * @param param the request object
     */
    public getTemplateShares(param: TemplateSettingsApiGetTemplateSharesRequest, options?: ConfigurationOptions): Promise<TemplateSharesResponse> {
        return this.api.getTemplateShares(param.templateId,  options).toPromise();
    }

    /**
     * Updates the settings for a specified template. Only the language field is currently supported. 
     * Update Template Settings
     * @param param the request object
     */
    public updateTemplateSettingsWithHttpInfo(param: TemplateSettingsApiUpdateTemplateSettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateSettingsResponse>> {
        return this.api.updateTemplateSettingsWithHttpInfo(param.templateId, param.templateSettingsUpdateRequest,  options).toPromise();
    }

    /**
     * Updates the settings for a specified template. Only the language field is currently supported. 
     * Update Template Settings
     * @param param the request object
     */
    public updateTemplateSettings(param: TemplateSettingsApiUpdateTemplateSettingsRequest, options?: ConfigurationOptions): Promise<TemplateSettingsResponse> {
        return this.api.updateTemplateSettings(param.templateId, param.templateSettingsUpdateRequest,  options).toPromise();
    }

    /**
     * Replaces the full list of Workspaces this Template is shared with. The caller must be a member of every Workspace being newly shared by this call. Unsharing a Workspace only requires permission to edit the Template. 
     * Update Template Sharing Settings
     * @param param the request object
     */
    public updateTemplateSharingSettingsWithHttpInfo(param: TemplateSettingsApiUpdateTemplateSharingSettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateSharesResponse>> {
        return this.api.updateTemplateSharingSettingsWithHttpInfo(param.templateId, param.templateSharesRequest,  options).toPromise();
    }

    /**
     * Replaces the full list of Workspaces this Template is shared with. The caller must be a member of every Workspace being newly shared by this call. Unsharing a Workspace only requires permission to edit the Template. 
     * Update Template Sharing Settings
     * @param param the request object
     */
    public updateTemplateSharingSettings(param: TemplateSettingsApiUpdateTemplateSharingSettingsRequest, options?: ConfigurationOptions): Promise<TemplateSharesResponse> {
        return this.api.updateTemplateSharingSettings(param.templateId, param.templateSharesRequest,  options).toPromise();
    }

}

import { ObservableTemplatesApi } from "./ObservableAPI";
import { TemplatesApiRequestFactory, TemplatesApiResponseProcessor} from "../apis/TemplatesApi";

export interface TemplatesApiCreateTemplateRequest {
    /**
     * Template creation request. Provide the template name and, optionally, the destination folder, owner, and metadata.
     * @type TemplateCreateFromUrlRequest
     * @memberof TemplatesApicreateTemplate
     */
    templateCreateFromUrlRequest: TemplateCreateFromUrlRequest
    /**
     * A comma-separated list of additional fields to include in the response.
     * Defaults to: undefined
     * @type Array&lt;&#39;content_date_modified&#39;&gt;
     * @memberof TemplatesApicreateTemplate
     */
    fields?: Array<'content_date_modified'>
}

export interface TemplatesApiCreateTemplateEditingSessionRequest {
    /**
     * Template ID 
     * Defaults to: undefined
     * @type string
     * @memberof TemplatesApicreateTemplateEditingSession
     */
    templateId: string
    /**
     * Editing session request. Identifies the user the E-Token is issued for and, optionally, how long the token stays valid.
     * @type EditingSessionRequest
     * @memberof TemplatesApicreateTemplateEditingSession
     */
    editingSessionRequest: EditingSessionRequest
}

export interface TemplatesApiCreateTemplateFromUploadRequest {
    /**
     * A comma-separated list of additional fields to include in the response.
     * Defaults to: undefined
     * @type Array&lt;&#39;content_date_modified&#39;&gt;
     * @memberof TemplatesApicreateTemplateFromUpload
     */
    fields?: Array<'content_date_modified'>
    /**
     * Binary PDF/DocX/RTF File.
     * Defaults to: undefined
     * @type HttpFile
     * @memberof TemplatesApicreateTemplateFromUpload
     */
    file?: HttpFile
    /**
     * JSON as a multipart/form-data string.
     * Defaults to: undefined
     * @type TemplateCreateRequest
     * @memberof TemplatesApicreateTemplateFromUpload
     */
    data?: TemplateCreateRequest
}

export interface TemplatesApiDeleteTemplateRequest {
    /**
     * Template ID 
     * Defaults to: undefined
     * @type string
     * @memberof TemplatesApideleteTemplate
     */
    templateId: string
}

export interface TemplatesApiDetailsTemplateRequest {
    /**
     * Template ID
     * Defaults to: undefined
     * @type string
     * @memberof TemplatesApidetailsTemplate
     */
    templateId: string
}

export interface TemplatesApiDuplicateTemplateRequest {
    /**
     * Template ID
     * Defaults to: undefined
     * @type string
     * @memberof TemplatesApiduplicateTemplate
     */
    templateId: string
    /**
     * Optional payload with a custom name for the duplicated template.
     * @type TemplateDuplicateRequest
     * @memberof TemplatesApiduplicateTemplate
     */
    templateDuplicateRequest?: TemplateDuplicateRequest
}

export interface TemplatesApiListTemplatesRequest {
    /**
     * Search query, case-insensitive. Filters the results by name; for documents, also by reference number (stored on the template level). 
     * Defaults to: undefined
     * @type string
     * @memberof TemplatesApilistTemplates
     */
    q?: string
    /**
     * Returns only the shared templates.
     * Defaults to: undefined
     * @type boolean
     * @memberof TemplatesApilistTemplates
     */
    shared?: boolean
    /**
     * Returns only the deleted templates.
     * Defaults to: undefined
     * @type boolean
     * @memberof TemplatesApilistTemplates
     */
    deleted?: boolean
    /**
     * Specify how many items to return per page. Default is 50, maximum is 100. 
     * Minimum: 1
     * Maximum: 100
     * Defaults to: 50
     * @type number
     * @memberof TemplatesApilistTemplates
     */
    count?: number
    /**
     * Specify which page of the dataset to return. 
     * Minimum: 1
     * Defaults to: undefined
     * @type number
     * @memberof TemplatesApilistTemplates
     */
    page?: number
    /**
     * Specify template ID.
     * Defaults to: undefined
     * @type string
     * @memberof TemplatesApilistTemplates
     */
    id?: string
    /**
     * UUID of the folder where the templates are stored.
     * Defaults to: undefined
     * @type string
     * @memberof TemplatesApilistTemplates
     */
    folderUuid?: string
    /**
     * Search tag. Filter by template tag.
     * Defaults to: undefined
     * @type Array&lt;string&gt;
     * @memberof TemplatesApilistTemplates
     */
    tag?: Array<string>
    /**
     * A comma-separated list of additional fields to include in the response.
     * Defaults to: undefined
     * @type Array&lt;&#39;content_date_modified&#39;&gt;
     * @memberof TemplatesApilistTemplates
     */
    fields?: Array<'content_date_modified'>
}

export interface TemplatesApiStatusTemplateRequest {
    /**
     * Template ID
     * Defaults to: undefined
     * @type string
     * @memberof TemplatesApistatusTemplate
     */
    templateId: string
}

export interface TemplatesApiUpdateTemplateRequest {
    /**
     * Template ID
     * Defaults to: undefined
     * @type string
     * @memberof TemplatesApiupdateTemplate
     */
    templateId: string
    /**
     * Partial template update. All fields are optional.
     * @type TemplateUpdateRequest
     * @memberof TemplatesApiupdateTemplate
     */
    templateUpdateRequest: TemplateUpdateRequest
}

export class ObjectTemplatesApi {
    private api: ObservableTemplatesApi

    public constructor(configuration: Configuration, requestFactory?: TemplatesApiRequestFactory, responseProcessor?: TemplatesApiResponseProcessor) {
        this.api = new ObservableTemplatesApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This operation allows you to create a new template by providing the necessary template details.
     * Create Template
     * @param param the request object
     */
    public createTemplateWithHttpInfo(param: TemplatesApiCreateTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateCreateResponse>> {
        return this.api.createTemplateWithHttpInfo(param.templateCreateFromUrlRequest, param.fields,  options).toPromise();
    }

    /**
     * This operation allows you to create a new template by providing the necessary template details.
     * Create Template
     * @param param the request object
     */
    public createTemplate(param: TemplatesApiCreateTemplateRequest, options?: ConfigurationOptions): Promise<TemplateCreateResponse> {
        return this.api.createTemplate(param.templateCreateFromUrlRequest, param.fields,  options).toPromise();
    }

    /**
     * Creates a new editing session for the Embedded Editor. The response includes an E-Token, which is required to open the template.  #### Limitations  - **Single Active Session per User-Template Pair**    Only one editing session can be active at a time for a specific user and template. Creating a new session for the same user-template pair will automatically invalidate the previous one.  - **Weekly Session Cap**    A maximum of **250** editing sessions can be created for a single template per week. Any attempt to exceed this limit will result in a `403 Forbidden` error. 
     * Create Template Editing Session 
     * @param param the request object
     */
    public createTemplateEditingSessionWithHttpInfo(param: TemplatesApiCreateTemplateEditingSessionRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateEditingSessionCreateResponse>> {
        return this.api.createTemplateEditingSessionWithHttpInfo(param.templateId, param.editingSessionRequest,  options).toPromise();
    }

    /**
     * Creates a new editing session for the Embedded Editor. The response includes an E-Token, which is required to open the template.  #### Limitations  - **Single Active Session per User-Template Pair**    Only one editing session can be active at a time for a specific user and template. Creating a new session for the same user-template pair will automatically invalidate the previous one.  - **Weekly Session Cap**    A maximum of **250** editing sessions can be created for a single template per week. Any attempt to exceed this limit will result in a `403 Forbidden` error. 
     * Create Template Editing Session 
     * @param param the request object
     */
    public createTemplateEditingSession(param: TemplatesApiCreateTemplateEditingSessionRequest, options?: ConfigurationOptions): Promise<TemplateEditingSessionCreateResponse> {
        return this.api.createTemplateEditingSession(param.templateId, param.editingSessionRequest,  options).toPromise();
    }

    /**
     * This asynchronous endpoint allows users to create a new template by uploading a file.  The uploaded file is processed in the background to generate the template. The maximum allowable file size for upload is 100 MB. Field tags and form fields are not supported yet.  Once the file is uploaded, the processing will happen asynchronously, and users need to check [the status of the template](https://developers.pandadoc.com/reference/status-template) creation. 
     * Create Template from File Upload
     * @param param the request object
     */
    public createTemplateFromUploadWithHttpInfo(param: TemplatesApiCreateTemplateFromUploadRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<TemplateCreateResponse>> {
        return this.api.createTemplateFromUploadWithHttpInfo(param.fields, param.file, param.data,  options).toPromise();
    }

    /**
     * This asynchronous endpoint allows users to create a new template by uploading a file.  The uploaded file is processed in the background to generate the template. The maximum allowable file size for upload is 100 MB. Field tags and form fields are not supported yet.  Once the file is uploaded, the processing will happen asynchronously, and users need to check [the status of the template](https://developers.pandadoc.com/reference/status-template) creation. 
     * Create Template from File Upload
     * @param param the request object
     */
    public createTemplateFromUpload(param: TemplatesApiCreateTemplateFromUploadRequest = {}, options?: ConfigurationOptions): Promise<TemplateCreateResponse> {
        return this.api.createTemplateFromUpload(param.fields, param.file, param.data,  options).toPromise();
    }

    /**
     * Delete a template
     * Delete Template
     * @param param the request object
     */
    public deleteTemplateWithHttpInfo(param: TemplatesApiDeleteTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteTemplateWithHttpInfo(param.templateId,  options).toPromise();
    }

    /**
     * Delete a template
     * Delete Template
     * @param param the request object
     */
    public deleteTemplate(param: TemplatesApiDeleteTemplateRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteTemplate(param.templateId,  options).toPromise();
    }

    /**
     * Get details about a template by `id`. Details include:  - Basic template information (name, author, etc) - Roles - All fields with values - All tokens with values - Pricing information (pricing tables, products, quotes) - Template metadata - Template tags - Content placeholders - Modification timestamps. Note that `date_modified` means any changes associated with the template roles, while `content_date_modified` logs any changes in the template content. 
     * Template Details
     * @param param the request object
     */
    public detailsTemplateWithHttpInfo(param: TemplatesApiDetailsTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateDetailsResponse>> {
        return this.api.detailsTemplateWithHttpInfo(param.templateId,  options).toPromise();
    }

    /**
     * Get details about a template by `id`. Details include:  - Basic template information (name, author, etc) - Roles - All fields with values - All tokens with values - Pricing information (pricing tables, products, quotes) - Template metadata - Template tags - Content placeholders - Modification timestamps. Note that `date_modified` means any changes associated with the template roles, while `content_date_modified` logs any changes in the template content. 
     * Template Details
     * @param param the request object
     */
    public detailsTemplate(param: TemplatesApiDetailsTemplateRequest, options?: ConfigurationOptions): Promise<TemplateDetailsResponse> {
        return this.api.detailsTemplate(param.templateId,  options).toPromise();
    }

    /**
     * ## Duplicate Template  Creates a copy of a template within the same workspace.  > 📘 **Permissions** > > Requires `can_read_templates` and `can_duplicate_templates` permissions. Duplicating templates owned by other users additionally requires `can_duplicate_any_template`. 
     * Duplicate Template
     * @param param the request object
     */
    public duplicateTemplateWithHttpInfo(param: TemplatesApiDuplicateTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateDuplicateResponse>> {
        return this.api.duplicateTemplateWithHttpInfo(param.templateId, param.templateDuplicateRequest,  options).toPromise();
    }

    /**
     * ## Duplicate Template  Creates a copy of a template within the same workspace.  > 📘 **Permissions** > > Requires `can_read_templates` and `can_duplicate_templates` permissions. Duplicating templates owned by other users additionally requires `can_duplicate_any_template`. 
     * Duplicate Template
     * @param param the request object
     */
    public duplicateTemplate(param: TemplatesApiDuplicateTemplateRequest, options?: ConfigurationOptions): Promise<TemplateDuplicateResponse> {
        return this.api.duplicateTemplate(param.templateId, param.templateDuplicateRequest,  options).toPromise();
    }

    /**
     * Retrieves a list of templates. You can filter results by a search query, tags, or fields.
     * List Templates
     * @param param the request object
     */
    public listTemplatesWithHttpInfo(param: TemplatesApiListTemplatesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<TemplateListResponse>> {
        return this.api.listTemplatesWithHttpInfo(param.q, param.shared, param.deleted, param.count, param.page, param.id, param.folderUuid, param.tag, param.fields,  options).toPromise();
    }

    /**
     * Retrieves a list of templates. You can filter results by a search query, tags, or fields.
     * List Templates
     * @param param the request object
     */
    public listTemplates(param: TemplatesApiListTemplatesRequest = {}, options?: ConfigurationOptions): Promise<TemplateListResponse> {
        return this.api.listTemplates(param.q, param.shared, param.deleted, param.count, param.page, param.id, param.folderUuid, param.tag, param.fields,  options).toPromise();
    }

    /**
     * ## Available Template Statuses  The following is a complete list of all possible template statuses returned:  | Template Status      | Status Description                                                                                                                      | | :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------- | | `template.UPLOADED`  | The template upload process has been initiated and is currently in progress. It will soon transition to the `template.PROCESSED` state. | | `template.PROCESSED` | The template has been successfully uploaded and created. At this stage, all aspects of the template are editable.                       | | `template.ERROR`     | The template upload process has failed. Please refer to the error details in the response for more information.                         | 
     * Template Status
     * @param param the request object
     */
    public statusTemplateWithHttpInfo(param: TemplatesApiStatusTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<TemplateStatusResponse>> {
        return this.api.statusTemplateWithHttpInfo(param.templateId,  options).toPromise();
    }

    /**
     * ## Available Template Statuses  The following is a complete list of all possible template statuses returned:  | Template Status      | Status Description                                                                                                                      | | :------------------- | :-------------------------------------------------------------------------------------------------------------------------------------- | | `template.UPLOADED`  | The template upload process has been initiated and is currently in progress. It will soon transition to the `template.PROCESSED` state. | | `template.PROCESSED` | The template has been successfully uploaded and created. At this stage, all aspects of the template are editable.                       | | `template.ERROR`     | The template upload process has failed. Please refer to the error details in the response for more information.                         | 
     * Template Status
     * @param param the request object
     */
    public statusTemplate(param: TemplatesApiStatusTemplateRequest, options?: ConfigurationOptions): Promise<TemplateStatusResponse> {
        return this.api.statusTemplate(param.templateId,  options).toPromise();
    }

    /**
     * Update a template. Currently supports updating template variables (`tokens`) and managing template roles.  > 🚧 Template status >  > You can only update a template in the PROCESSED status (`template.PROCESSED`).  >  > After creating a new template, it usually retains a `template.uploaded` status for 3-5 seconds while the template syncs across PandaDoc servers. When the template is available for further API calls, the template moves to the `template.PROCESSED` state. Use [Template Status](https://developers.pandadoc.com/reference/status-template) or Webhooks to check template status.  ## Managing template roles  Pass a `roles` array to replace the full set of template roles in a single request:    - Items with an existing `id` update that role (`name`, `signing_order`).   - Items without an `id` create a new role.   - Existing roles whose `id` is not in the array are deleted.  Role names must be unique within a template. Preassigned contacts and contact groups attached to roles in the template editor are preserved on updates and removed together with their role on deletion — they are not managed by this endpoint. 
     * Update Template
     * @param param the request object
     */
    public updateTemplateWithHttpInfo(param: TemplatesApiUpdateTemplateRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.updateTemplateWithHttpInfo(param.templateId, param.templateUpdateRequest,  options).toPromise();
    }

    /**
     * Update a template. Currently supports updating template variables (`tokens`) and managing template roles.  > 🚧 Template status >  > You can only update a template in the PROCESSED status (`template.PROCESSED`).  >  > After creating a new template, it usually retains a `template.uploaded` status for 3-5 seconds while the template syncs across PandaDoc servers. When the template is available for further API calls, the template moves to the `template.PROCESSED` state. Use [Template Status](https://developers.pandadoc.com/reference/status-template) or Webhooks to check template status.  ## Managing template roles  Pass a `roles` array to replace the full set of template roles in a single request:    - Items with an existing `id` update that role (`name`, `signing_order`).   - Items without an `id` create a new role.   - Existing roles whose `id` is not in the array are deleted.  Role names must be unique within a template. Preassigned contacts and contact groups attached to roles in the template editor are preserved on updates and removed together with their role on deletion — they are not managed by this endpoint. 
     * Update Template
     * @param param the request object
     */
    public updateTemplate(param: TemplatesApiUpdateTemplateRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.updateTemplate(param.templateId, param.templateUpdateRequest,  options).toPromise();
    }

}

import { ObservableUsersApi } from "./ObservableAPI";
import { UsersApiRequestFactory, UsersApiResponseProcessor} from "../apis/UsersApi";

export interface UsersApiCreateAccessTokenRequest {
    /**
     * This value must be set to &#x60;refresh_token&#x60;.
     * Defaults to: &#39;refresh_token&#39;
     * @type string
     * @memberof UsersApicreateAccessToken
     */
    grantType?: string
    /**
     * Client ID that is automatically generated after application creation in the Developer Dashboard.
     * Defaults to: undefined
     * @type string
     * @memberof UsersApicreateAccessToken
     */
    clientId?: string
    /**
     * Client secret that is automatically generated after application creation in the Developer Dashboard.
     * Defaults to: undefined
     * @type string
     * @memberof UsersApicreateAccessToken
     */
    clientSecret?: string
    /**
     * &#x60;auth_code&#x60; from the server on the previous step (Authorize a PandaDoc User). Valid for 60 seconds and can be used only once. 
     * Defaults to: undefined
     * @type string
     * @memberof UsersApicreateAccessToken
     */
    code?: string
    /**
     * Requested permissions. Use &#x60;read write&#x60; as the default value to send documents. &#x60;read+write&#x60; is deprecated; use &#x60;read write&#x60;. 
     * Defaults to: undefined
     * @type string
     * @memberof UsersApicreateAccessToken
     */
    scope?: string
    /**
     * &#x60;refresh_token&#x60; you received and stored from the server when initially creating an &#x60;access_token&#x60;. 
     * Defaults to: undefined
     * @type string
     * @memberof UsersApicreateAccessToken
     */
    refreshToken?: string
}

export interface UsersApiCreateApiKeyRequest {
    /**
     * Workspace id.
     * Defaults to: undefined
     * @type string
     * @memberof UsersApicreateApiKey
     */
    workspaceId: string
    /**
     * The type of API key to generate and, optionally, the workspace admin who will own it.
     * @type ApiKeyCreateRequest
     * @memberof UsersApicreateApiKey
     */
    apiKeyCreateRequest: ApiKeyCreateRequest
}

export interface UsersApiCreateUserRequest {
    /**
     * The user to create and the workspaces, roles and license to assign.
     * @type UserCreateRequest
     * @memberof UsersApicreateUser
     */
    userCreateRequest: UserCreateRequest
    /**
     * Send a confirmation email to the user that was added to workspace(s).
     * Defaults to: undefined
     * @type boolean
     * @memberof UsersApicreateUser
     */
    notifyUser?: boolean
    /**
     * Send a confirmation email to all workspace admins indicating that the user has been added to the workspace.
     * Defaults to: undefined
     * @type boolean
     * @memberof UsersApicreateUser
     */
    notifyWsAdmins?: boolean
}

export interface UsersApiCreateWorkspaceRequest {
    /**
     * The workspace to create.
     * @type WorkspaceCreateRequest
     * @memberof UsersApicreateWorkspace
     */
    workspaceCreateRequest: WorkspaceCreateRequest
}

export interface UsersApiDeactivateWorkspaceRequest {
    /**
     * Workspace id.
     * Defaults to: undefined
     * @type string
     * @memberof UsersApideactivateWorkspace
     */
    workspaceId: string
    /**
     * Optional deactivation options. Send an empty object when no options are needed.
     * @type any
     * @memberof UsersApideactivateWorkspace
     */
    body?: any
}

export interface UsersApiDetailsUserRequest {
    /**
     * A unique identifier of the user.
     * Defaults to: undefined
     * @type string
     * @memberof UsersApidetailsUser
     */
    userId: string
}

export interface UsersApiListUsersRequest {
    /**
     * Number of elements in page.
     * Minimum: 0
     * Maximum: 50
     * Defaults to: 50
     * @type number
     * @memberof UsersApilistUsers
     */
    count?: number
    /**
     * Page number.
     * Minimum: 0
     * Defaults to: 1
     * @type number
     * @memberof UsersApilistUsers
     */
    page?: number
    /**
     * Filter option - show users with removed memberships.
     * Defaults to: true
     * @type boolean
     * @memberof UsersApilistUsers
     */
    showRemoved?: boolean
}

export interface UsersApiListWorkspacesRequest {
    /**
     * Search query, case-insensitive. Filters the results by name; for documents, also by reference number (stored on the template level). 
     * Defaults to: undefined
     * @type string
     * @memberof UsersApilistWorkspaces
     */
    q?: string
    /**
     * Specify how many items to return per page. Default is 50, maximum is 100. 
     * Minimum: 1
     * Maximum: 100
     * Defaults to: 50
     * @type number
     * @memberof UsersApilistWorkspaces
     */
    count?: number
    /**
     * Page number.
     * Minimum: 1
     * Defaults to: 1
     * @type number
     * @memberof UsersApilistWorkspaces
     */
    page?: number
}

export interface UsersApiUpdateWorkspaceRequest {
    /**
     * Workspace id. 
     * Defaults to: undefined
     * @type string
     * @memberof UsersApiupdateWorkspace
     */
    workspaceId: string
    /**
     * Workspace fields to update. Omit a field to keep its current value. Send &#x60;null&#x60; in &#x60;branding.logo_url&#x60; or &#x60;branding.accent_color&#x60; to clear the customer-facing branding. 
     * @type WorkspaceUpdateRequest
     * @memberof UsersApiupdateWorkspace
     */
    workspaceUpdateRequest: WorkspaceUpdateRequest
}

export class ObjectUsersApi {
    private api: ObservableUsersApi

    public constructor(configuration: Configuration, requestFactory?: UsersApiRequestFactory, responseProcessor?: UsersApiResponseProcessor) {
        this.api = new ObservableUsersApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Create or refresh an access token to make requests on behalf of a user. This endpoint is used to obtain an `access_token` and `refresh_token` for the first time, and to refresh the `access_token` when it expires. This endpoint is part of OAuth 2.0 implementation. You need to configure OAuth App to obtain `client_id` and `client_secret`. Read more about [OAuth 2.0 implementation](https://developers.pandadoc.com/reference/authentication-process). Make sure you\'re sending the header `Content-Type: application/x-www-form-urlencoded`.   ## Create Access Token As a result of the OAuth 2.0 user authentication process, you should get a `code` that can be exchanged for an `access_token`. Use this endpoint to do this exchange, and to refresh the token later.  > 🚧 Invalid Grant? >  > If you receive an `invalid grant` response, the `code` from the [Authorize a PandaDoc User](ref:authorize-a-user) step above has most likely expired or was already used. The `code` is valid for **60 seconds** and can be used only once, so exchange it for an `access_token` right after the redirect. A new `code` value must be generated if it expired, if you wish to change API users or permissions, or simply to get a new `code` value for the same PandaDoc user.  > 📘 expires_in >  > `expires_in` is based in seconds. Currently, a token expires in 31535999 seconds = 1 year.  ## Refresh Access Token Eventually, `access_token` expires and accessing an API method returns **401 unauthorized**. Your application needs to refresh the OAuth2 token with the stored `refresh_token` returned when initially creating an access token.  Once refreshed, calls on behalf of the originally authorized user can resume immediately. Use the newly returned `access_token` for all future API requests.  > 🚧 Invalid Grant? >  > If you receive an `invalid grant` response, it is likely because your `refresh_token` is invalid. 
     * Create Access Token
     * @param param the request object
     */
    public createAccessTokenWithHttpInfo(param: UsersApiCreateAccessTokenRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<OAuth2AccessTokenResponse>> {
        return this.api.createAccessTokenWithHttpInfo(param.grantType, param.clientId, param.clientSecret, param.code, param.scope, param.refreshToken,  options).toPromise();
    }

    /**
     * Create or refresh an access token to make requests on behalf of a user. This endpoint is used to obtain an `access_token` and `refresh_token` for the first time, and to refresh the `access_token` when it expires. This endpoint is part of OAuth 2.0 implementation. You need to configure OAuth App to obtain `client_id` and `client_secret`. Read more about [OAuth 2.0 implementation](https://developers.pandadoc.com/reference/authentication-process). Make sure you\'re sending the header `Content-Type: application/x-www-form-urlencoded`.   ## Create Access Token As a result of the OAuth 2.0 user authentication process, you should get a `code` that can be exchanged for an `access_token`. Use this endpoint to do this exchange, and to refresh the token later.  > 🚧 Invalid Grant? >  > If you receive an `invalid grant` response, the `code` from the [Authorize a PandaDoc User](ref:authorize-a-user) step above has most likely expired or was already used. The `code` is valid for **60 seconds** and can be used only once, so exchange it for an `access_token` right after the redirect. A new `code` value must be generated if it expired, if you wish to change API users or permissions, or simply to get a new `code` value for the same PandaDoc user.  > 📘 expires_in >  > `expires_in` is based in seconds. Currently, a token expires in 31535999 seconds = 1 year.  ## Refresh Access Token Eventually, `access_token` expires and accessing an API method returns **401 unauthorized**. Your application needs to refresh the OAuth2 token with the stored `refresh_token` returned when initially creating an access token.  Once refreshed, calls on behalf of the originally authorized user can resume immediately. Use the newly returned `access_token` for all future API requests.  > 🚧 Invalid Grant? >  > If you receive an `invalid grant` response, it is likely because your `refresh_token` is invalid. 
     * Create Access Token
     * @param param the request object
     */
    public createAccessToken(param: UsersApiCreateAccessTokenRequest = {}, options?: ConfigurationOptions): Promise<OAuth2AccessTokenResponse> {
        return this.api.createAccessToken(param.grantType, param.clientId, param.clientSecret, param.code, param.scope, param.refreshToken,  options).toPromise();
    }

    /**
     * Generate a new API key for the workspace. Check out [API Key Authentication article](https://developers.pandadoc.com/reference/api-key-authentication-process) for detailed API Keys description.  > 📘  > - Only an **Org Admin** can generate an API keys. > - To make another user a key\'s owner, pass `user_id` of this user. The user should has an **Admin** role in the workspace. > - Generating a new key invalidates existing key with the same type. Using this request, you can deactivate the key you\'re using for the request. 
     * Create API Key
     * @param param the request object
     */
    public createApiKeyWithHttpInfo(param: UsersApiCreateApiKeyRequest, options?: ConfigurationOptions): Promise<HttpInfo<ApiKeyCreateResponse>> {
        return this.api.createApiKeyWithHttpInfo(param.workspaceId, param.apiKeyCreateRequest,  options).toPromise();
    }

    /**
     * Generate a new API key for the workspace. Check out [API Key Authentication article](https://developers.pandadoc.com/reference/api-key-authentication-process) for detailed API Keys description.  > 📘  > - Only an **Org Admin** can generate an API keys. > - To make another user a key\'s owner, pass `user_id` of this user. The user should has an **Admin** role in the workspace. > - Generating a new key invalidates existing key with the same type. Using this request, you can deactivate the key you\'re using for the request. 
     * Create API Key
     * @param param the request object
     */
    public createApiKey(param: UsersApiCreateApiKeyRequest, options?: ConfigurationOptions): Promise<ApiKeyCreateResponse> {
        return this.api.createApiKey(param.workspaceId, param.apiKeyCreateRequest,  options).toPromise();
    }

    /**
     * Create users, and assign them roles, licenses, and workspaces.  - You must be an organization admin to create users. - We check that the user email domain matches your organization domain. - We check that the user email and phone number have a valid format. 
     * Create User
     * @param param the request object
     */
    public createUserWithHttpInfo(param: UsersApiCreateUserRequest, options?: ConfigurationOptions): Promise<HttpInfo<UserCreateResponse>> {
        return this.api.createUserWithHttpInfo(param.userCreateRequest, param.notifyUser, param.notifyWsAdmins,  options).toPromise();
    }

    /**
     * Create users, and assign them roles, licenses, and workspaces.  - You must be an organization admin to create users. - We check that the user email domain matches your organization domain. - We check that the user email and phone number have a valid format. 
     * Create User
     * @param param the request object
     */
    public createUser(param: UsersApiCreateUserRequest, options?: ConfigurationOptions): Promise<UserCreateResponse> {
        return this.api.createUser(param.userCreateRequest, param.notifyUser, param.notifyWsAdmins,  options).toPromise();
    }

    /**
     * Create a workspace in your organization.  - You need to be an Org Admin to create a workspace. - You will be added to the new workspace with an Admin role. 
     * Create Workspace
     * @param param the request object
     */
    public createWorkspaceWithHttpInfo(param: UsersApiCreateWorkspaceRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkspaceCreateResponse>> {
        return this.api.createWorkspaceWithHttpInfo(param.workspaceCreateRequest,  options).toPromise();
    }

    /**
     * Create a workspace in your organization.  - You need to be an Org Admin to create a workspace. - You will be added to the new workspace with an Admin role. 
     * Create Workspace
     * @param param the request object
     */
    public createWorkspace(param: UsersApiCreateWorkspaceRequest, options?: ConfigurationOptions): Promise<WorkspaceCreateResponse> {
        return this.api.createWorkspace(param.workspaceCreateRequest,  options).toPromise();
    }

    /**
     * Deactivate the workspace, remove all the members from it and make it  unavailable. 
     * Deactivate Workspace
     * @param param the request object
     */
    public deactivateWorkspaceWithHttpInfo(param: UsersApiDeactivateWorkspaceRequest, options?: ConfigurationOptions): Promise<HttpInfo<any>> {
        return this.api.deactivateWorkspaceWithHttpInfo(param.workspaceId, param.body,  options).toPromise();
    }

    /**
     * Deactivate the workspace, remove all the members from it and make it  unavailable. 
     * Deactivate Workspace
     * @param param the request object
     */
    public deactivateWorkspace(param: UsersApiDeactivateWorkspaceRequest, options?: ConfigurationOptions): Promise<any> {
        return this.api.deactivateWorkspace(param.workspaceId, param.body,  options).toPromise();
    }

    /**
     * Get detailed information about a specific user by their ID, including contact information, license type, and workspace roles.  You must be an organization admin to get user details. 
     * Get User Details
     * @param param the request object
     */
    public detailsUserWithHttpInfo(param: UsersApiDetailsUserRequest, options?: ConfigurationOptions): Promise<HttpInfo<UserDetailsResponse>> {
        return this.api.detailsUserWithHttpInfo(param.userId,  options).toPromise();
    }

    /**
     * Get detailed information about a specific user by their ID, including contact information, license type, and workspace roles.  You must be an organization admin to get user details. 
     * Get User Details
     * @param param the request object
     */
    public detailsUser(param: UsersApiDetailsUserRequest, options?: ConfigurationOptions): Promise<UserDetailsResponse> {
        return this.api.detailsUser(param.userId,  options).toPromise();
    }

    /**
     * Get a list of all users with membership in your organization, with their contact information, license type, and workspace roles.  You must be an organization admin to list users. 
     * List Users
     * @param param the request object
     */
    public listUsersWithHttpInfo(param: UsersApiListUsersRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<UserListResponse>> {
        return this.api.listUsersWithHttpInfo(param.count, param.page, param.showRemoved,  options).toPromise();
    }

    /**
     * Get a list of all users with membership in your organization, with their contact information, license type, and workspace roles.  You must be an organization admin to list users. 
     * List Users
     * @param param the request object
     */
    public listUsers(param: UsersApiListUsersRequest = {}, options?: ConfigurationOptions): Promise<UserListResponse> {
        return this.api.listUsers(param.count, param.page, param.showRemoved,  options).toPromise();
    }

    /**
     * Get a list of all the active workspaces in the organization. 
     * List Workspaces
     * @param param the request object
     */
    public listWorkspacesWithHttpInfo(param: UsersApiListWorkspacesRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<WorkspaceListResponse>> {
        return this.api.listWorkspacesWithHttpInfo(param.q, param.count, param.page,  options).toPromise();
    }

    /**
     * Get a list of all the active workspaces in the organization. 
     * List Workspaces
     * @param param the request object
     */
    public listWorkspaces(param: UsersApiListWorkspacesRequest = {}, options?: ConfigurationOptions): Promise<WorkspaceListResponse> {
        return this.api.listWorkspaces(param.q, param.count, param.page,  options).toPromise();
    }

    /**
     * Update a workspace\'s name and branding.  - You need to be an Org Admin to update a workspace. 
     * [Beta] Update Workspace
     * @param param the request object
     */
    public updateWorkspaceWithHttpInfo(param: UsersApiUpdateWorkspaceRequest, options?: ConfigurationOptions): Promise<HttpInfo<WorkspaceUpdateResponse>> {
        return this.api.updateWorkspaceWithHttpInfo(param.workspaceId, param.workspaceUpdateRequest,  options).toPromise();
    }

    /**
     * Update a workspace\'s name and branding.  - You need to be an Org Admin to update a workspace. 
     * [Beta] Update Workspace
     * @param param the request object
     */
    public updateWorkspace(param: UsersApiUpdateWorkspaceRequest, options?: ConfigurationOptions): Promise<WorkspaceUpdateResponse> {
        return this.api.updateWorkspace(param.workspaceId, param.workspaceUpdateRequest,  options).toPromise();
    }

}

import { ObservableWebhookEventsApi } from "./ObservableAPI";
import { WebhookEventsApiRequestFactory, WebhookEventsApiResponseProcessor} from "../apis/WebhookEventsApi";

export interface WebhookEventsApiDetailsWebhookEventRequest {
    /**
     * Webhook event uuid. 
     * Defaults to: undefined
     * @type string
     * @memberof WebhookEventsApidetailsWebhookEvent
     */
    webhookEventId: string
}

export interface WebhookEventsApiListWebhookEventsRequest {
    /**
     * Specify how many event results to return. 
     * Minimum: 0
     * Defaults to: undefined
     * @type number
     * @memberof WebhookEventsApilistWebhookEvents
     */
    count: number
    /**
     * Specify which page of the dataset to return. 
     * Minimum: 0
     * Defaults to: undefined
     * @type number
     * @memberof WebhookEventsApilistWebhookEvents
     */
    page: number
    /**
     * Return results where the event creation time is greater than or equal to this value.
     * Defaults to: undefined
     * @type Date
     * @memberof WebhookEventsApilistWebhookEvents
     */
    since?: Date
    /**
     * Return results where the event creation time is less than this value.
     * Defaults to: undefined
     * @type Date
     * @memberof WebhookEventsApilistWebhookEvents
     */
    to?: Date
    /**
     * Returns results by the specified event types.
     * Defaults to: undefined
     * @type Array&lt;WebhookEventTriggerEnum&gt;
     * @memberof WebhookEventsApilistWebhookEvents
     */
    type?: Array<WebhookEventTriggerEnum>
    /**
     * Returns results with the specified HTTP status codes.
     * Defaults to: undefined
     * @type Array&lt;WebhookEventHttpStatusCodeGroupEnum&gt;
     * @memberof WebhookEventsApilistWebhookEvents
     */
    httpStatusCode?: Array<WebhookEventHttpStatusCodeGroupEnum>
    /**
     * Returns results with the following errors.
     * Defaults to: undefined
     * @type Array&lt;WebhookEventErrorEnum&gt;
     * @memberof WebhookEventsApilistWebhookEvents
     */
    error?: Array<WebhookEventErrorEnum>
}

export class ObjectWebhookEventsApi {
    private api: ObservableWebhookEventsApi

    public constructor(configuration: Configuration, requestFactory?: WebhookEventsApiRequestFactory, responseProcessor?: WebhookEventsApiResponseProcessor) {
        this.api = new ObservableWebhookEventsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This operation fetches detailed information about a specific webhook event using its unique identifier.
     * Webhook Event Details
     * @param param the request object
     */
    public detailsWebhookEventWithHttpInfo(param: WebhookEventsApiDetailsWebhookEventRequest, options?: ConfigurationOptions): Promise<HttpInfo<WebhookEventDetailsResponse>> {
        return this.api.detailsWebhookEventWithHttpInfo(param.webhookEventId,  options).toPromise();
    }

    /**
     * This operation fetches detailed information about a specific webhook event using its unique identifier.
     * Webhook Event Details
     * @param param the request object
     */
    public detailsWebhookEvent(param: WebhookEventsApiDetailsWebhookEventRequest, options?: ConfigurationOptions): Promise<WebhookEventDetailsResponse> {
        return this.api.detailsWebhookEvent(param.webhookEventId,  options).toPromise();
    }

    /**
     * This operation retrieves a paginated list of all webhook events.
     * List Webhook Events
     * @param param the request object
     */
    public listWebhookEventsWithHttpInfo(param: WebhookEventsApiListWebhookEventsRequest, options?: ConfigurationOptions): Promise<HttpInfo<WebhookEventPageResponse>> {
        return this.api.listWebhookEventsWithHttpInfo(param.count, param.page, param.since, param.to, param.type, param.httpStatusCode, param.error,  options).toPromise();
    }

    /**
     * This operation retrieves a paginated list of all webhook events.
     * List Webhook Events
     * @param param the request object
     */
    public listWebhookEvents(param: WebhookEventsApiListWebhookEventsRequest, options?: ConfigurationOptions): Promise<WebhookEventPageResponse> {
        return this.api.listWebhookEvents(param.count, param.page, param.since, param.to, param.type, param.httpStatusCode, param.error,  options).toPromise();
    }

}

import { ObservableWebhookSubscriptionsApi } from "./ObservableAPI";
import { WebhookSubscriptionsApiRequestFactory, WebhookSubscriptionsApiResponseProcessor} from "../apis/WebhookSubscriptionsApi";

export interface WebhookSubscriptionsApiCreateWebhookSubscriptionRequest {
    /**
     * The webhook subscription to create, including the destination URL, payload fields and triggers.
     * @type WebhookSubscriptionCreateRequest
     * @memberof WebhookSubscriptionsApicreateWebhookSubscription
     */
    webhookSubscriptionCreateRequest: WebhookSubscriptionCreateRequest
}

export interface WebhookSubscriptionsApiDeleteWebhookSubscriptionRequest {
    /**
     * Webhook subscription uuid 
     * Defaults to: undefined
     * @type string
     * @memberof WebhookSubscriptionsApideleteWebhookSubscription
     */
    webhookSubscriptionId: string
}

export interface WebhookSubscriptionsApiDetailsWebhookSubscriptionRequest {
    /**
     * Webhook subscription uuid
     * Defaults to: undefined
     * @type string
     * @memberof WebhookSubscriptionsApidetailsWebhookSubscription
     */
    webhookSubscriptionId: string
}

export interface WebhookSubscriptionsApiListWebhookSubscriptionsRequest {
}

export interface WebhookSubscriptionsApiUpdateWebhookSubscriptionRequest {
    /**
     * Webhook subscription uuid
     * Defaults to: undefined
     * @type string
     * @memberof WebhookSubscriptionsApiupdateWebhookSubscription
     */
    webhookSubscriptionId: string
    /**
     * The webhook subscription fields to update.
     * @type WebhookSubscriptionUpdateRequest
     * @memberof WebhookSubscriptionsApiupdateWebhookSubscription
     */
    webhookSubscriptionUpdateRequest: WebhookSubscriptionUpdateRequest
}

export interface WebhookSubscriptionsApiUpdateWebhookSubscriptionSharedKeyRequest {
    /**
     * Webhook subscription uuid
     * Defaults to: undefined
     * @type string
     * @memberof WebhookSubscriptionsApiupdateWebhookSubscriptionSharedKey
     */
    webhookSubscriptionId: string
}

export class ObjectWebhookSubscriptionsApi {
    private api: ObservableWebhookSubscriptionsApi

    public constructor(configuration: Configuration, requestFactory?: WebhookSubscriptionsApiRequestFactory, responseProcessor?: WebhookSubscriptionsApiResponseProcessor) {
        this.api = new ObservableWebhookSubscriptionsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * This operation creates a new webhook subscription by specifying its details.
     * Create Webhook Subscription
     * @param param the request object
     */
    public createWebhookSubscriptionWithHttpInfo(param: WebhookSubscriptionsApiCreateWebhookSubscriptionRequest, options?: ConfigurationOptions): Promise<HttpInfo<WebhookSubscriptionItemResponse>> {
        return this.api.createWebhookSubscriptionWithHttpInfo(param.webhookSubscriptionCreateRequest,  options).toPromise();
    }

    /**
     * This operation creates a new webhook subscription by specifying its details.
     * Create Webhook Subscription
     * @param param the request object
     */
    public createWebhookSubscription(param: WebhookSubscriptionsApiCreateWebhookSubscriptionRequest, options?: ConfigurationOptions): Promise<WebhookSubscriptionItemResponse> {
        return this.api.createWebhookSubscription(param.webhookSubscriptionCreateRequest,  options).toPromise();
    }

    /**
     * This operation deletes a specific webhook subscription identified by its UUID.
     * Delete Webhook Subscription
     * @param param the request object
     */
    public deleteWebhookSubscriptionWithHttpInfo(param: WebhookSubscriptionsApiDeleteWebhookSubscriptionRequest, options?: ConfigurationOptions): Promise<HttpInfo<void>> {
        return this.api.deleteWebhookSubscriptionWithHttpInfo(param.webhookSubscriptionId,  options).toPromise();
    }

    /**
     * This operation deletes a specific webhook subscription identified by its UUID.
     * Delete Webhook Subscription
     * @param param the request object
     */
    public deleteWebhookSubscription(param: WebhookSubscriptionsApiDeleteWebhookSubscriptionRequest, options?: ConfigurationOptions): Promise<void> {
        return this.api.deleteWebhookSubscription(param.webhookSubscriptionId,  options).toPromise();
    }

    /**
     * Get webhook subscription by uuid 
     * Get Webhook Subscription Details
     * @param param the request object
     */
    public detailsWebhookSubscriptionWithHttpInfo(param: WebhookSubscriptionsApiDetailsWebhookSubscriptionRequest, options?: ConfigurationOptions): Promise<HttpInfo<WebhookSubscriptionItemResponse>> {
        return this.api.detailsWebhookSubscriptionWithHttpInfo(param.webhookSubscriptionId,  options).toPromise();
    }

    /**
     * Get webhook subscription by uuid 
     * Get Webhook Subscription Details
     * @param param the request object
     */
    public detailsWebhookSubscription(param: WebhookSubscriptionsApiDetailsWebhookSubscriptionRequest, options?: ConfigurationOptions): Promise<WebhookSubscriptionItemResponse> {
        return this.api.detailsWebhookSubscription(param.webhookSubscriptionId,  options).toPromise();
    }

    /**
     * This operation fetches a paginated list of webhook subscriptions.
     * List Webhook Subscriptions
     * @param param the request object
     */
    public listWebhookSubscriptionsWithHttpInfo(param: WebhookSubscriptionsApiListWebhookSubscriptionsRequest = {}, options?: ConfigurationOptions): Promise<HttpInfo<WebhookSubscriptionListResponse>> {
        return this.api.listWebhookSubscriptionsWithHttpInfo( options).toPromise();
    }

    /**
     * This operation fetches a paginated list of webhook subscriptions.
     * List Webhook Subscriptions
     * @param param the request object
     */
    public listWebhookSubscriptions(param: WebhookSubscriptionsApiListWebhookSubscriptionsRequest = {}, options?: ConfigurationOptions): Promise<WebhookSubscriptionListResponse> {
        return this.api.listWebhookSubscriptions( options).toPromise();
    }

    /**
     * This operation updates the details of a webhook subscription.
     * Update Webhook Subscription
     * @param param the request object
     */
    public updateWebhookSubscriptionWithHttpInfo(param: WebhookSubscriptionsApiUpdateWebhookSubscriptionRequest, options?: ConfigurationOptions): Promise<HttpInfo<WebhookSubscriptionItemResponse>> {
        return this.api.updateWebhookSubscriptionWithHttpInfo(param.webhookSubscriptionId, param.webhookSubscriptionUpdateRequest,  options).toPromise();
    }

    /**
     * This operation updates the details of a webhook subscription.
     * Update Webhook Subscription
     * @param param the request object
     */
    public updateWebhookSubscription(param: WebhookSubscriptionsApiUpdateWebhookSubscriptionRequest, options?: ConfigurationOptions): Promise<WebhookSubscriptionItemResponse> {
        return this.api.updateWebhookSubscription(param.webhookSubscriptionId, param.webhookSubscriptionUpdateRequest,  options).toPromise();
    }

    /**
     * This operation regenerates the shared key for a specific webhook subscription identified by its UUID.
     * Update Webhook Subscription Shared Key
     * @param param the request object
     */
    public updateWebhookSubscriptionSharedKeyWithHttpInfo(param: WebhookSubscriptionsApiUpdateWebhookSubscriptionSharedKeyRequest, options?: ConfigurationOptions): Promise<HttpInfo<WebhookSubscriptionSharedKeyResponse>> {
        return this.api.updateWebhookSubscriptionSharedKeyWithHttpInfo(param.webhookSubscriptionId,  options).toPromise();
    }

    /**
     * This operation regenerates the shared key for a specific webhook subscription identified by its UUID.
     * Update Webhook Subscription Shared Key
     * @param param the request object
     */
    public updateWebhookSubscriptionSharedKey(param: WebhookSubscriptionsApiUpdateWebhookSubscriptionSharedKeyRequest, options?: ConfigurationOptions): Promise<WebhookSubscriptionSharedKeyResponse> {
        return this.api.updateWebhookSubscriptionSharedKey(param.webhookSubscriptionId,  options).toPromise();
    }

}

import { ObservableWorkspacePrivacySettingsApi } from "./ObservableAPI";
import { WorkspacePrivacySettingsApiRequestFactory, WorkspacePrivacySettingsApiResponseProcessor} from "../apis/WorkspacePrivacySettingsApi";

export interface WorkspacePrivacySettingsApiGetWorkspacePrivacySettingsRequest {
    /**
     * Workspace id.
     * Defaults to: undefined
     * @type string
     * @memberof WorkspacePrivacySettingsApigetWorkspacePrivacySettings
     */
    workspaceId: string
}

export interface WorkspacePrivacySettingsApiUpdateWorkspacePrivacySettingsRequest {
    /**
     * Workspace id.
     * Defaults to: undefined
     * @type string
     * @memberof WorkspacePrivacySettingsApiupdateWorkspacePrivacySettings
     */
    workspaceId: string
    /**
     * AI privacy settings to change. Omit fields you want to leave unchanged.
     * @type PrivacySettingsUpdateRequest
     * @memberof WorkspacePrivacySettingsApiupdateWorkspacePrivacySettings
     */
    privacySettingsUpdateRequest: PrivacySettingsUpdateRequest
}

export class ObjectWorkspacePrivacySettingsApi {
    private api: ObservableWorkspacePrivacySettingsApi

    public constructor(configuration: Configuration, requestFactory?: WorkspacePrivacySettingsApiRequestFactory, responseProcessor?: WorkspacePrivacySettingsApiResponseProcessor) {
        this.api = new ObservableWorkspacePrivacySettingsApi(configuration, requestFactory, responseProcessor);
    }

    /**
     * Returns the privacy settings currently in effect for a workspace in your organization.  You must be an **organization admin**. Organization admin is an organization-wide role and is separate from workspace admin. Workspace admin alone is not enough for this endpoint.  List workspaces with `GET /public/v1/workspaces` when you need workspace ids. 
     * [Beta] Workspace Privacy Settings Details
     * @param param the request object
     */
    public getWorkspacePrivacySettingsWithHttpInfo(param: WorkspacePrivacySettingsApiGetWorkspacePrivacySettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<PrivacySettings>> {
        return this.api.getWorkspacePrivacySettingsWithHttpInfo(param.workspaceId,  options).toPromise();
    }

    /**
     * Returns the privacy settings currently in effect for a workspace in your organization.  You must be an **organization admin**. Organization admin is an organization-wide role and is separate from workspace admin. Workspace admin alone is not enough for this endpoint.  List workspaces with `GET /public/v1/workspaces` when you need workspace ids. 
     * [Beta] Workspace Privacy Settings Details
     * @param param the request object
     */
    public getWorkspacePrivacySettings(param: WorkspacePrivacySettingsApiGetWorkspacePrivacySettingsRequest, options?: ConfigurationOptions): Promise<PrivacySettings> {
        return this.api.getWorkspacePrivacySettings(param.workspaceId,  options).toPromise();
    }

    /**
     * Updates one or more AI privacy settings for a workspace in your organization.  This is a PATCH: include only the fields you want to change. Fields you omit keep their current values. Unknown properties are ignored.  You must be an **organization admin**. Organization admin is an organization-wide role and is separate from workspace admin. Workspace admin alone is not enough for this endpoint.  ## Writable fields  - `ai_features_enabled` - `ai_on_premises_processing_enabled` - `ai_cloud_third_party_enabled` - `ai_third_party_training_enabled`  HIPAA (`hipaa_compliance_enabled`), 21 CFR Part 11 (`cfr11_compliance_enabled`), and `ai_on_premises_training_enabled` are returned on read but cannot be changed through this endpoint.  ## Cascades  - Setting `ai_features_enabled` to `false` also turns off   `ai_on_premises_processing_enabled`, `ai_cloud_third_party_enabled`,   `ai_on_premises_training_enabled`, and `ai_third_party_training_enabled`. - When `hipaa_compliance_enabled` is `true` for the workspace, the same   AI fields are forced off, including values sent in the same request. 
     * [Beta] Update Workspace Privacy Settings
     * @param param the request object
     */
    public updateWorkspacePrivacySettingsWithHttpInfo(param: WorkspacePrivacySettingsApiUpdateWorkspacePrivacySettingsRequest, options?: ConfigurationOptions): Promise<HttpInfo<PrivacySettings>> {
        return this.api.updateWorkspacePrivacySettingsWithHttpInfo(param.workspaceId, param.privacySettingsUpdateRequest,  options).toPromise();
    }

    /**
     * Updates one or more AI privacy settings for a workspace in your organization.  This is a PATCH: include only the fields you want to change. Fields you omit keep their current values. Unknown properties are ignored.  You must be an **organization admin**. Organization admin is an organization-wide role and is separate from workspace admin. Workspace admin alone is not enough for this endpoint.  ## Writable fields  - `ai_features_enabled` - `ai_on_premises_processing_enabled` - `ai_cloud_third_party_enabled` - `ai_third_party_training_enabled`  HIPAA (`hipaa_compliance_enabled`), 21 CFR Part 11 (`cfr11_compliance_enabled`), and `ai_on_premises_training_enabled` are returned on read but cannot be changed through this endpoint.  ## Cascades  - Setting `ai_features_enabled` to `false` also turns off   `ai_on_premises_processing_enabled`, `ai_cloud_third_party_enabled`,   `ai_on_premises_training_enabled`, and `ai_third_party_training_enabled`. - When `hipaa_compliance_enabled` is `true` for the workspace, the same   AI fields are forced off, including values sent in the same request. 
     * [Beta] Update Workspace Privacy Settings
     * @param param the request object
     */
    public updateWorkspacePrivacySettings(param: WorkspacePrivacySettingsApiUpdateWorkspacePrivacySettingsRequest, options?: ConfigurationOptions): Promise<PrivacySettings> {
        return this.api.updateWorkspacePrivacySettings(param.workspaceId, param.privacySettingsUpdateRequest,  options).toPromise();
    }

}
