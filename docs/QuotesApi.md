# .QuotesApi

All URIs are relative to *https://api.pandadoc.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**batchUpdateQuotes**](QuotesApi.md#batchUpdateQuotes) | **PATCH** /public/v1/documents/{document_id}/quotes | [Beta] Update Multiple Quotes
[**updateQuote**](QuotesApi.md#updateQuote) | **PUT** /public/v1/documents/{document_id}/quotes/{quote_id} | Quote update


# **batchUpdateQuotes**
> QuotesBatchUpdateResponse batchUpdateQuotes(quotesBatchUpdateRequest)

This operation updates multiple quotes within a single document in one request — the batch variant of <a href=\"#/operations/updateQuote\">Quote update</a>. The response is always `200 OK` once the request itself is valid; each quote\'s outcome is reported independently in `results[]`, so one bad quote does not fail the others. If several requests update the same quote in parallel, the last write wins. See `QuotesBatchUpdateResult` for the possible per-quote outcomes.  > 📘 **Permissions** > > Requires the \'Can Edit Document\' and \'Can Edit Content\' permissions. > The document must be in Draft (`document.draft`). > Updating quotes is available on plans that include > [Product Catalog](https://support.pandadoc.com/en/articles/9714691-product-catalog).  > 🚧 **Beta** > > This endpoint is currently in beta and may change without notice.  > 🚧 Payload size > > The maximum request body size is 512 KiB (524288 bytes). Larger requests return `413` before any quote is processed. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.QuotesApi(configuration);

const body:pd_api.QuotesApiBatchUpdateQuotesRequest = {
  // string | The unique identifier of the document. 
  documentId: "D3okRfgHRX7NEhavcACReB",
  // QuotesBatchUpdateRequest | Batch payload. Each entry carries the quote `id` plus the same fields as the single-quote update request. 
  quotesBatchUpdateRequest: {
    quotes: [
      null,
    ],
  },
};

apiInstance.batchUpdateQuotes(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **quotesBatchUpdateRequest** | **QuotesBatchUpdateRequest**| Batch payload. Each entry carries the quote &#x60;id&#x60; plus the same fields as the single-quote update request.  |
 **documentId** | [**string**] | The unique identifier of the document.  | defaults to undefined


### Return type

**QuotesBatchUpdateResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | The batch was processed. See &#x60;results[].status&#x60; for each quote\&#39;s outcome. |  -  |
**400** | Bad Request |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**413** | Request entity too large. |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

# **updateQuote**
> QuoteResponse updateQuote(quoteUpdateRequest)

This operation updates the details of a specific quote within a document by specifying the document ID and quote ID.  > 📘 **Permissions** > > Requires the \'Can Edit Document\' and \'Can Edit Content\' permissions. > The document must be in Draft (`document.draft`). > Updating quotes is available on plans that include > [Product Catalog](https://support.pandadoc.com/en/articles/9714691-product-catalog).  > 🚧 Payload size > > The maximum request body size is 512 KiB (524288 bytes). Larger requests return `413` and are not applied. 

### Example


```typescript
import * as pd_api from 'pandadoc-node-client';

// replace it with your API key
const API_KEY = "YOUR_API_KEY";
const configuration = pd_api.createConfiguration(
    { authMethods: {apiKey: `API-Key ${API_KEY}`} }
);
const apiInstance = new pd_api.QuotesApi(configuration);

const body:pd_api.QuotesApiUpdateQuoteRequest = {
  // string | The unique identifier of the document. 
  documentId: "D3okRfgHRX7NEhavcACReB",
  // string | Quote ID
  quoteId: "99aaa4f9-3250-4f5b-a953-6d7bfc5d8c9e",
  // QuoteUpdateRequest | Quote update payload. Sections and items are replaced by the lists in the request, so pass every section and item you want to keep, in the desired order. 
  quoteUpdateRequest: {
    currency: "USD",
    summary: {
      customColumns: {
        "key": "key_example",
      },
      discounts: {
        "key": {
          type: "percent",
          value: 3.14,
        },
      },
      fees: {
        "key": {
          type: "percent",
          value: 3.14,
        },
      },
      taxes: {
        "key": {
          type: "percent",
          value: 3.14,
        },
      },
    },
    sections: [
      {
        id: "id_example",
        name: "Section name",
        summary: {
          customColumns: {
            "key": "key_example",
          },
          discounts: {
            "key": {
              type: "percent",
              value: 3.14,
            },
          },
          fees: {
            "key": {
              type: "percent",
              value: 3.14,
            },
          },
          taxes: {
            "key": {
              type: "percent",
              value: 3.14,
            },
          },
        },
        columns: [
          {
            header: "header_example",
            name: "name_example",
            mergeName: "mergeName_example",
            hidden: true,
            hiddenInContent: true,
            formulaExpression: "formulaExpression_example",
            options: [
              {
                value: "Black",
                isDefault: false,
              },
            ],
          },
        ],
        items: [
          {
            id: "id_example",
            sku: "#",
            name: "",
            description: "",
            images: ["https://example.com/images/product.png"],
            thumbnail: "https://example.com/images/product.png",
            qty: 10,
            price: 42.42,
            priceSettings: {
              baseValue: 3.14,
              tiers: [
                {
                  minQty: 1,
                  value: 3.14,
                },
              ],
            },
            cost: 42.42,
            billingFrequency: "weekly",
            contractTerm: 1,
            referenceId: "referenceId_example",
            options: {
              selected: true,
              qtyEditable: true,
              optional: false,
            },
            customColumns: {
              "key": "key_example",
            },
            externalColumns: {
              "key": "key_example",
            },
            textColumns: {
              "key": "key_example",
            },
            discounts: {
              "key": {
                type: "percent",
                value: 3.14,
              },
            },
            taxes: {
              "key": {
                type: "percent",
                value: 3.14,
              },
            },
            fees: {
              "key": {
                type: "percent",
                value: 3.14,
              },
            },
            multipliers: {
              "key": 3.14,
            },
          },
        ],
        settings: {
          optional: true,
          selected: true,
          selectionType: "custom",
        },
      },
    ],
    settings: {
      selectionType: "custom",
    },
  },
};

apiInstance.updateQuote(body).then((data) => {
  console.log('API called successfully. Returned data: %o', data);
}).catch((error) => console.error(error));
```


### Parameters

Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **quoteUpdateRequest** | **QuoteUpdateRequest**| Quote update payload. Sections and items are replaced by the lists in the request, so pass every section and item you want to keep, in the desired order.  |
 **documentId** | [**string**] | The unique identifier of the document.  | defaults to undefined
 **quoteId** | [**string**] | Quote ID | defaults to undefined


### Return type

**QuoteResponse**

### Authorization

[apiKey](../README.md#apiKey), [oauth2](../README.md#oauth2)

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**401** | Authentication error |  -  |
**403** | Permission error |  -  |
**404** | Not found |  -  |
**409** | Conflict |  -  |
**413** | Request entity too large. |  -  |
**429** | Too Many Requests |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)

