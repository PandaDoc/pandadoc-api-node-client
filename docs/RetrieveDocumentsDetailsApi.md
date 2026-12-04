# .RetrieveDocumentsDetailsApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**detailsDocument**](RetrieveDocumentsDetailsApi.md#detailsDocument) | **GET** /public/v1/documents/{document_id}/details | Get Document Details
[**getDocumentEsignDisclosure**](RetrieveDocumentsDetailsApi.md#getDocumentEsignDisclosure) | **GET** /public/v1/documents/{document_id}/esign-disclosure | Document eSign disclosure
[**listDocuments**](RetrieveDocumentsDetailsApi.md#listDocuments) | **GET** /public/v1/documents | List Documents
[**statusDocument**](RetrieveDocumentsDetailsApi.md#statusDocument) | **GET** /public/v1/documents/{document_id} | Get Document Status


# **detailsDocument**
> DocumentDetailsResponse detailsDocument()

Return detailed data about a document. Use Document Status for getting just a basic info and status.  Get details about a document by its `id`. Details include:  - Basic document information (name, document state, owner, sender, grand total, etc.) - Recipients (completion status, signing order, etc.) - Fields with values (incl. Collect Files field) - Tokens (variables) with values - Pricing information (pricing tables, products, quotes, etc.) - Content block names for table, image, and text blocks (tables, images, texts) - Metadata - Tags - Linked objects - [Approval flow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) (if present) - Active editing lock (holder and expiry), when the document is locked - Timestamps associated with a document. Note that `date_modified` means any changes associated with the recipients and document status, while `content_date_modified` reflects any changes in the document content. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.RetrieveDocumentsDetailsApi(configuration);

const body:pd_api.RetrieveDocumentsDetailsApiDetailsDocumentRequest = {
  // string | Specify document ID.
  documentId: "f9CbJKS4ZAs6nU629cuowb",
};

apiInstance.detailsDocument(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID. | defaults to undefined


### Return type

**DocumentDetailsResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **getDocumentEsignDisclosure**
> DocumentESignDisclosure getDocumentEsignDisclosure()

Retrieves the current version of eSign disclosure text for a specified document. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.RetrieveDocumentsDetailsApi(configuration);

const body:pd_api.RetrieveDocumentsDetailsApiGetDocumentEsignDisclosureRequest = {
  // string | The unique identifier of the document. 
  documentId: "D3okRfgHRX7NEhavcACReB",
};

apiInstance.getDocumentEsignDisclosure(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | The unique identifier of the document.  | defaults to undefined


### Return type

**DocumentESignDisclosure**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | ESign disclosure text retrieved successfully. |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDocuments**
> DocumentListResponse listDocuments()

This endpoint will let you list and search for the documents. ### [Here](https://developers.pandadoc.com/docs/list-search-documents-api) you can find how to filter, search and order documents. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.RetrieveDocumentsDetailsApi(configuration);

const body:pd_api.RetrieveDocumentsDetailsApiListDocumentsRequest = {
  // string | Filters by parent template. This Parameter can\'t be used with form_id. (optional)
  templateId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // string | Filters by parent form. This parameter can\'t be used with template_id. (optional)
  formId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // string | Filters by the folder where the documents are stored. (optional)
  folderUuid: "BhVzRcxH9Z2LgfPPGXFUBa",
  // string | Filters by recipient or approver with this \'contact_id\'. (optional)
  contactId: "9FeAY2NB3C9qDdtQRb4tTL",
  // number | Limits the size of the response. Default is 50 documents, maximum is 100 documents. (optional)
  count: 50,
  // number | Paginates the search result. Increase value to get the next page of results. (optional)
  page: 1,
  // DocumentOrderingFieldsEnum | Defines the sorting of the result. Use `date_created` for ASC and `-date_created` for DESC sorting.  (optional)
  orderBy: "date_status_changed",
  // Date | Limits results to the documents with the `date_created` greater than or equal to this value. (optional)
  createdFrom: new Date('2024-10-27T15:22:23.132757Z'),
  // Date | Limits results to the documents with the `date_created` less than this value. (optional)
  createdTo: new Date('2024-10-27T15:22:23.132757Z'),
  // boolean | Returns only the deleted documents. (optional)
  deleted: false,
  // string | Searches for a document by its `id`. (optional)
  id: "BhVzRcxH9Z2LgfPPGXFUBa",
  // Date | Limits results to the documents with the `date_completed` greater than or equal to this value. (optional)
  completedFrom: new Date('2024-10-27T15:22:23.132757Z'),
  // Date | Limits results to the documents with the `date_completed` less than this value. (optional)
  completedTo: new Date('2024-10-27T15:22:23.132757Z'),
  // string | Filter documents by the owner\'s \'membership_id\'. (optional)
  membershipId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // Array<string> | Filters documents by metadata. Pass metadata in the format of `metadata_{metadata-key}={metadata-value}` such as `metadata_opportunity_id=2181432`. The `metadata_` prefix is always required. (optional)
  metadata: ["metadata_opportunity_id=2181432","metadata_custom_key=custom_value"],
  // Date | Limits results to the documents with the `date_modified` greater than or equal to this value. (optional)
  modifiedFrom: new Date('2024-10-27T15:22:23.132757Z'),
  // Date | Limits results to the documents with the `date_modified` less than this value. (optional)
  modifiedTo: new Date('2024-10-27T15:22:23.132757Z'),
  // string | Search query, case-insensitive. Filters the results by name; for documents, also by reference number (stored on the template level).  (optional)
  q: "Sample Document",
  // DocumentStatusRequestEnum | Filters documents by the status.   * 0: document.draft   * 1: document.sent   * 2: document.completed   * 3: document.uploaded   * 4: document.error   * 5: document.viewed   * 6: document.waiting_approval   * 7: document.approved   * 8: document.rejected   * 9: document.waiting_pay   * 10: document.paid   * 11: document.voided   * 12: document.declined   * 13: document.external_review   * 14: document.scheduled  (optional)
  status: 5,
  // DocumentStatusRequestEnum | Exludes documents with this status.   * 0: document.draft   * 1: document.sent   * 2: document.completed   * 3: document.uploaded   * 4: document.error   * 5: document.viewed   * 6: document.waiting_approval   * 7: document.approved   * 8: document.rejected   * 9: document.waiting_pay   * 10: document.paid   * 11: document.voided   * 12: document.declined   * 13: document.external_review   * 14: document.scheduled  (optional)
  statusNe: 5,
  // string | Filters documents by tag. (optional)
  tag: "tag_1",
};

apiInstance.listDocuments(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **templateId** | [**string**] | Filters by parent template. This Parameter can\&#39;t be used with form_id. | (optional) defaults to undefined
 **formId** | [**string**] | Filters by parent form. This parameter can\&#39;t be used with template_id. | (optional) defaults to undefined
 **folderUuid** | [**string**] | Filters by the folder where the documents are stored. | (optional) defaults to undefined
 **contactId** | [**string**] | Filters by recipient or approver with this \&#39;contact_id\&#39;. | (optional) defaults to undefined
 **count** | [**number**] | Limits the size of the response. Default is 50 documents, maximum is 100 documents. | (optional) defaults to undefined
 **page** | [**number**] | Paginates the search result. Increase value to get the next page of results. | (optional) defaults to undefined
 **orderBy** | **DocumentOrderingFieldsEnum** | Defines the sorting of the result. Use &#x60;date_created&#x60; for ASC and &#x60;-date_created&#x60; for DESC sorting.  | (optional) defaults to undefined
 **createdFrom** | [**Date**] | Limits results to the documents with the &#x60;date_created&#x60; greater than or equal to this value. | (optional) defaults to undefined
 **createdTo** | [**Date**] | Limits results to the documents with the &#x60;date_created&#x60; less than this value. | (optional) defaults to undefined
 **deleted** | [**boolean**] | Returns only the deleted documents. | (optional) defaults to undefined
 **id** | [**string**] | Searches for a document by its &#x60;id&#x60;. | (optional) defaults to undefined
 **completedFrom** | [**Date**] | Limits results to the documents with the &#x60;date_completed&#x60; greater than or equal to this value. | (optional) defaults to undefined
 **completedTo** | [**Date**] | Limits results to the documents with the &#x60;date_completed&#x60; less than this value. | (optional) defaults to undefined
 **membershipId** | [**string**] | Filter documents by the owner\&#39;s \&#39;membership_id\&#39;. | (optional) defaults to undefined
 **metadata** | **Array&lt;string&gt;** | Filters documents by metadata. Pass metadata in the format of &#x60;metadata_{metadata-key}&#x3D;{metadata-value}&#x60; such as &#x60;metadata_opportunity_id&#x3D;2181432&#x60;. The &#x60;metadata_&#x60; prefix is always required. | (optional) defaults to undefined
 **modifiedFrom** | [**Date**] | Limits results to the documents with the &#x60;date_modified&#x60; greater than or equal to this value. | (optional) defaults to undefined
 **modifiedTo** | [**Date**] | Limits results to the documents with the &#x60;date_modified&#x60; less than this value. | (optional) defaults to undefined
 **q** | [**string**] | Search query, case-insensitive. Filters the results by name; for documents, also by reference number (stored on the template level).  | (optional) defaults to undefined
 **status** | **DocumentStatusRequestEnum** | Filters documents by the status.   * 0: document.draft   * 1: document.sent   * 2: document.completed   * 3: document.uploaded   * 4: document.error   * 5: document.viewed   * 6: document.waiting_approval   * 7: document.approved   * 8: document.rejected   * 9: document.waiting_pay   * 10: document.paid   * 11: document.voided   * 12: document.declined   * 13: document.external_review   * 14: document.scheduled  | (optional) defaults to undefined
 **statusNe** | **DocumentStatusRequestEnum** | Exludes documents with this status.   * 0: document.draft   * 1: document.sent   * 2: document.completed   * 3: document.uploaded   * 4: document.error   * 5: document.viewed   * 6: document.waiting_approval   * 7: document.approved   * 8: document.rejected   * 9: document.waiting_pay   * 10: document.paid   * 11: document.voided   * 12: document.declined   * 13: document.external_review   * 14: document.scheduled  | (optional) defaults to undefined
 **tag** | [**string**] | Filters documents by tag. | (optional) defaults to undefined


### Return type

**DocumentListResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **statusDocument**
> DocumentStatusResponse statusDocument()

It is useful to request document status to ensure a document is in the expected state before calling additional API methods.   ### Required Document Statuses  Here are some common methods and the `document.status` required to proceed:  | API Method           | Required Document State | | :------------------- | :---------------------- | | Send A Document      | `document.draft`        | | Get Document Details | `document.draft`        | | Embed A Document     | `document.sent`         | | Download A Document  | `document.completed`    |  > 📘 Polling vs Webhooks >  > If you are using the `GET` document status endpoint for [**polling**](https://en.wikipedia.org/wiki/Polling_(computer_science)), we also support and recommend using **webhooks** for event-driven needs: <https://developers.pandadoc.com/docs/listen-document-status-changes#/>  ### Available Document Statuses  The following is a complete list of all possible document statuses returned:  | Document Status             | Status Description                                                                                                                                                                                                               | | :-------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | | `document.uploaded`         | The document has just been created or uploaded. It is in processing and will be in `document.draft` state soon.                                                                                                           | | `document.error`            | The document creation has failed. This status is terminal, you should stop polling after getting it. | `document.draft`            | The document is in a draft state. All aspects of the document can be edited in this state. Our API does not support edits after the document has been created, but it can still be edited manually on <https://app.pandadoc.com> | | `document.sent`             | The document has been \"sealed\" and optionally sent. No further document edits can occur except for document recipient(s) filling out or signing the document.                                                                    | | `document.viewed`           | Document recipient(s) have viewed the sent document.                                                                                                                                                                             | | `document.waiting_approval` | The document has an [automatic approval workflow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) and has not yet been approved.                                                      | | `document.rejected`         | The document has an [automatic approval workflow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) and was rejected.                                                                   | | `document.approved`         | The document has an [automatic approval workflow](https://support.pandadoc.com/en/articles/9714799-approval-workflow) and was approved.                                                                   | | `document.waiting_pay`      | The document has a [Stripe payment](https://support.pandadoc.com/en/articles/9714942-stripe-checkout-payments) option and is awaiting payment.                                                                              | | `document.paid`             | The document has a [Stripe payment](https://support.pandadoc.com/en/articles/9714942-stripe-checkout-payments) option and was paid.                                                                                         | | `document.completed`        | The document has been completed by all recipients.                                                                                                                                                                               | | `document.voided`           | The document expired and is no longer available for completion or signature.                                                                                                                                                     | | `document.declined`         | The document was [manually marked](https://support.pandadoc.com/en/articles/9714842-manually-change-document-status) as \"Declined\"                                                                                    | | `document.external_review`  | The document is reviewed by it\'s recipient using Suggest Edit feature                                                                                                                                                            | | `document.scheduled`        | The document is a draft scheduled to be sent automatically at a future time.                                                                                                                                                     | 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.RetrieveDocumentsDetailsApi(configuration);

const body:pd_api.RetrieveDocumentsDetailsApiStatusDocumentRequest = {
  // string | Specify document ID.
  documentId: "fANp5wW5EwY7AkiTkTGekZ",
};

apiInstance.statusDocument(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID. | defaults to undefined


### Return type

**DocumentStatusResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

