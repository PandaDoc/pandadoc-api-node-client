# .DocumentLinkToCRMApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**createDocumentLinkedObject**](DocumentLinkToCRMApi.md#createDocumentLinkedObject) | **POST** /public/v1/documents/{document_id}/linked-objects | Create Document Linked Object
[**deleteDocumentLinkedObject**](DocumentLinkToCRMApi.md#deleteDocumentLinkedObject) | **DELETE** /public/v1/documents/{document_id}/linked-objects/{linked_object_id} | Delete Document Linked Object
[**listDocumentLinkedObjects**](DocumentLinkToCRMApi.md#listDocumentLinkedObjects) | **GET** /public/v1/documents/{document_id}/linked-objects | List Document Linked Objects
[**listDocumentsByLinkedObject**](DocumentLinkToCRMApi.md#listDocumentsByLinkedObject) | **GET** /public/v1/documents/linked-objects | List Documents by Linked Object
[**refreshDocumentLinkedObject**](DocumentLinkToCRMApi.md#refreshDocumentLinkedObject) | **POST** /public/v1/documents/{document_id}/linked-objects/{linked_object_id}/refresh | Refresh Document from Linked Object


# **createDocumentLinkedObject**
> LinkedObjectCreateResponse createDocumentLinkedObject(linkedObjectCreateRequest)

Create a linked object in the document.  > 🚧  >  > You can only link each document to each CRM once. This ensures the consistent functionality of the [two-way CRM sync](https://support.pandadoc.com/en/articles/9714877-hubspot-crm#h_3a3344e8-2a6e-4fd8-86be-0da8c121e4ac). >  > You can, however, link one document to several external systems. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentLinkToCRMApi(configuration);

const body:pd_api.DocumentLinkToCRMApiCreateDocumentLinkedObjectRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // LinkedObjectCreateRequest | The CRM record to link the document to: the integration `provider`, the `entity_type`, and the `entity_id` of the record in that external system. 
  linkedObjectCreateRequest: {
    provider: "pipedrive",
    entityType: "deal",
    entityId: "9372",
  },
};

apiInstance.createDocumentLinkedObject(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **linkedObjectCreateRequest** | **LinkedObjectCreateRequest**| The CRM record to link the document to: the integration &#x60;provider&#x60;, the &#x60;entity_type&#x60;, and the &#x60;entity_id&#x60; of the record in that external system.  |
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined


### Return type

**LinkedObjectCreateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**201** | Created |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **deleteDocumentLinkedObject**
> void deleteDocumentLinkedObject()

Delete a linked object associated with a document.

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentLinkToCRMApi(configuration);

const body:pd_api.DocumentLinkToCRMApiDeleteDocumentLinkedObjectRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // string | Specify linked object ID.
  linkedObjectId: "deb0d530-d759-4189-a422-8d2265e01b2e",
};

apiInstance.deleteDocumentLinkedObject(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined
 **linkedObjectId** | [**string**] | Specify linked object ID. | defaults to undefined


### Return type

**void**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | No content |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDocumentLinkedObjects**
> LinkedObjectListResponse listDocumentLinkedObjects()

Get a list of linked objects for the document. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentLinkToCRMApi(configuration);

const body:pd_api.DocumentLinkToCRMApiListDocumentLinkedObjectsRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
};

apiInstance.listDocumentLinkedObjects(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined


### Return type

**LinkedObjectListResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Success response |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **listDocumentsByLinkedObject**
> Array<LinkedObjectDocumentItem> listDocumentsByLinkedObject()

Get a list of documents connected to a linked object - an entity from an integration.

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentLinkToCRMApi(configuration);

const body:pd_api.DocumentLinkToCRMApiListDocumentsByLinkedObjectRequest = {
  // string | You can get entity id from your integration, for example, from a url of a HubSpot deal.
  entityId: "12345",
  // string | See the available entity types: https://developers.pandadoc.com/reference/link-service#examples-of-the-most-popular-crms 
  entityType: "deal",
  // string | See the available providers: https://developers.pandadoc.com/reference/link-service#examples-of-the-most-popular-crms 
  provider: "hubspot",
  // string | Defines the sorting of the result. Use a `-` prefix for descending order (e.g., `-date_created`).  (optional)
  orderBy: "-date_created",
  // Array<string> | Filters documents by the workspace memberships that own them. Pass one entry per membership ID; repeated values are combined with OR.  (optional)
  ownerIds: ["owner1","owner2"],
};

apiInstance.listDocumentsByLinkedObject(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **entityId** | [**string**] | You can get entity id from your integration, for example, from a url of a HubSpot deal. | defaults to undefined
 **entityType** | [**string**] | See the available entity types: https://developers.pandadoc.com/reference/link-service#examples-of-the-most-popular-crms  | defaults to undefined
 **provider** | [**string**] | See the available providers: https://developers.pandadoc.com/reference/link-service#examples-of-the-most-popular-crms  | defaults to undefined
 **orderBy** | [**string**] | Defines the sorting of the result. Use a &#x60;-&#x60; prefix for descending order (e.g., &#x60;-date_created&#x60;).  | (optional) defaults to '-date_created'
 **ownerIds** | **Array&lt;string&gt;** | Filters documents by the workspace memberships that own them. Pass one entry per membership ID; repeated values are combined with OR.  | (optional) defaults to undefined


### Return type

**Array<LinkedObjectDocumentItem>**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | 200 |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **refreshDocumentLinkedObject**
> void refreshDocumentLinkedObject()

Pull the latest data from a CRM object linked to the document. This is the same as clicking **Refresh** in the document editor.  The refresh updates the document\'s variables and merge fields with data from the linked CRM object. For HubSpot, Pipedrive, and Salesforce, it also pulls the object\'s line items into quote blocks and pricing tables, and applies the template\'s Merge Rules to them.  Use [List Linked Objects](https://developers.pandadoc.com/reference/list-document-linked-objects) to get the `linked_object_id`, or [Create Linked Object](https://developers.pandadoc.com/reference/create-document-linked-object) to link one first.  > 🚧 Requirements > > - The document must be in the `document.draft` status. Otherwise, the endpoint returns `403`. > - The API user must be able to edit the document\'s content. > - Only one refresh can run on a document at a time. A second request returns `409` until the first one finishes.  > 📘 If the refresh can\'t fetch line items from a CRM that supports them, the endpoint returns `502` with the `products_fetch_error` code. Variables and merge fields may already be updated. Retry the request. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.DocumentLinkToCRMApi(configuration);

const body:pd_api.DocumentLinkToCRMApiRefreshDocumentLinkedObjectRequest = {
  // string | Specify document ID. 
  documentId: "BhVzRcxH9Z2LgfPPGXFUBa",
  // string | Specify linked object ID.
  linkedObjectId: "deb0d530-d759-4189-a422-8d2265e01b2e",
};

apiInstance.refreshDocumentLinkedObject(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **documentId** | [**string**] | Specify document ID.  | defaults to undefined
 **linkedObjectId** | [**string**] | Specify linked object ID. | defaults to undefined


### Return type

**void**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**204** | The document was refreshed with data from the linked CRM object. |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**423** | Document is locked for editing |  -  |
**429** | Too Many Requests |  -  |
**500** | Internal Server Error |  -  |
**502** | Line items could not be fetched from the CRM. Variables and merge fields may already be updated. Retry the request. |  -  |
**504** | The CRM didn\&#39;t respond in time. Retry the request later. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

